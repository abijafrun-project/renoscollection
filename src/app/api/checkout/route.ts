import { NextResponse } from "next/server";
import crypto from "crypto";
import { cookies } from "next/headers";
import {
  createOrderRecord,
  readStore,
  validateCouponCode,
} from "@/lib/data/store";
import { calculateOrderTotals, normalizeUaePhone, UAE_EMIRATES } from "@/lib/uae";
import { createServerCardCheckoutSession } from "@/lib/payments/gateway";
import type { Emirate, Order, OrderItem } from "@/types/ecommerce";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const db = await readStore();

    const customerName = String(body.customerName || "").trim();
    const customerEmail = String(body.customerEmail || "").trim().toLowerCase();
    const phoneCheck = normalizeUaePhone(String(body.customerPhone || ""));
    const emirate = String(body.emirate || "") as Emirate;
    const area = String(body.area || "").trim();
    const buildingName = String(body.buildingName || "").trim();
    const apartmentOrVilla = String(body.apartmentOrVilla || "").trim();
    const deliveryInstructions = String(body.deliveryInstructions || "").trim();
    const paymentMethod = body.paymentMethod === "card" ? "card" : "cod";
    const couponCode = body.couponCode ? String(body.couponCode).trim() : null;
    const requestedItems = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return NextResponse.json(
        { error: "Valid customer name and email address are required." },
        { status: 400 }
      );
    }

    if (!phoneCheck.valid) {
      return NextResponse.json(
        { error: "Please enter a valid UAE mobile number (e.g. +971 50 123 4567)." },
        { status: 400 }
      );
    }

    if (!UAE_EMIRATES.some((e) => e.value === emirate)) {
      return NextResponse.json({ error: "Invalid UAE Emirate selected." }, { status: 400 });
    }

    if (!area || !buildingName || !apartmentOrVilla) {
      return NextResponse.json(
        { error: "Area, building/street, and apartment or villa number are required." },
        { status: 400 }
      );
    }

    if (requestedItems.length === 0) {
      return NextResponse.json({ error: "Your shopping bag is empty." }, { status: 400 });
    }

    if (paymentMethod === "cod" && !db.settings.codEnabled) {
      return NextResponse.json(
        { error: "Cash on Delivery is currently disabled by store administration." },
        { status: 400 }
      );
    }

    // Resolve prices and verify variant stock exclusively on the server
    const verifiedItems: OrderItem[] = [];
    let subtotalAed = 0;

    for (const reqItem of requestedItems) {
      const product = db.products.find(
        (p) => p.id === reqItem.productId && p.isActive
      );
      const variant = product?.variants.find((v) => v.id === reqItem.variantId);
      const qty = Math.max(1, Math.floor(Number(reqItem.quantity || 1)));

      if (!product || !variant) {
        return NextResponse.json(
          { error: "One or more selected items are no longer available." },
          { status: 400 }
        );
      }

      if (!variant.isAvailable || variant.stockQuantity < qty) {
        return NextResponse.json(
          {
            error: `Insufficient stock for ${product.nameEn} (${variant.colorNameEn}). Available: ${variant.stockQuantity}.`,
          },
          { status: 409 }
        );
      }

      const unitPriceAed = variant.priceOverrideAed ?? product.priceAed;
      const lineTotalAed = Number((unitPriceAed * qty).toFixed(2));
      subtotalAed += lineTotalAed;

      const imageUrl =
        product.images.find((i) => i.variantId === variant.id)?.imageUrl ||
        product.images.find((i) => i.isPrimary)?.imageUrl ||
        product.images[0]?.imageUrl;

      verifiedItems.push({
        id: `oi-${crypto.randomUUID()}`,
        productId: product.id,
        variantId: variant.id,
        productNameEn: product.nameEn,
        productNameAr: product.nameAr,
        variantLabel:
          variant.size && variant.size !== "One Size"
            ? `${variant.colorNameEn} · ${variant.size}`
            : variant.colorNameEn,
        sku: variant.sku,
        unitPriceAed,
        quantity: qty,
        lineTotalAed,
        imageUrl,
      });
    }

    // Server-side coupon validation
    let discountAed = 0;
    let verifiedCouponCode: string | null = null;
    if (couponCode) {
      const couponCheck = await validateCouponCode(couponCode, subtotalAed);
      if (couponCheck.valid) {
        discountAed = couponCheck.discountAed;
        verifiedCouponCode = couponCheck.coupon.code;
      }
    }

    const pricing = calculateOrderTotals({
      subtotalAed,
      discountAed,
      emirate,
      paymentMethod,
      shippingRules: db.shippingRules,
      settings: db.settings,
    });

    const cookieStore = await cookies();
    const sessionUserId = cookieStore.get("renos_user_id")?.value || null;
    const orderNumber = `RN-${new Date().getFullYear()}-${crypto
      .randomInt(100000, 999999)
      .toString()}`;

    // Never simulate card payments: require live server-side gateway session
    if (paymentMethod === "card") {
      const siteUrl =
        process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;

      const gatewayResult = await createServerCardCheckoutSession({
        orderNumber,
        amountAed: pricing.totalAed,
        customerEmail,
        customerName,
        siteUrl,
        items: [
          ...verifiedItems.map((i) => ({
            name: `${i.productNameEn} (${i.variantLabel})`,
            unitAmountAed: i.unitPriceAed,
            quantity: i.quantity,
          })),
          ...(pricing.shippingFeeAed > 0
            ? [
                {
                  name: `UAE Courier Delivery (${emirate})`,
                  unitAmountAed: pricing.shippingFeeAed,
                  quantity: 1,
                },
              ]
            : []),
        ],
      });

      if (!gatewayResult.ok) {
        return NextResponse.json(
          {
            error: gatewayResult.message,
            code: gatewayResult.code,
            missingVars: gatewayResult.missingVars,
          },
          { status: 422 }
        );
      }

      const pendingOrder: Order = {
        id: `ord-${crypto.randomUUID()}`,
        orderNumber,
        userId: sessionUserId,
        customerName,
        customerEmail,
        customerPhone: phoneCheck.formatted,
        emirate,
        area,
        buildingName,
        apartmentOrVilla,
        deliveryInstructions,
        paymentMethod: "card",
        paymentStatus: "pending",
        paymentProvider: gatewayResult.provider,
        paymentReference: gatewayResult.referenceId,
        orderStatus: "pending",
        deliveryStatus: "awaiting_dispatch",
        couponCode: verifiedCouponCode,
        subtotalAed: pricing.subtotalAed,
        discountAed: pricing.discountAed,
        shippingFeeAed: pricing.shippingFeeAed,
        vatRate: pricing.vatRatePercent,
        vatAed: pricing.vatAed,
        totalAed: pricing.totalAed,
        createdAt: new Date().toISOString(),
        items: verifiedItems,
      };

      await createOrderRecord(pendingOrder);
      return NextResponse.json({
        ok: true,
        orderNumber,
        checkoutUrl: gatewayResult.checkoutUrl,
      });
    }

    // Cash on Delivery order placement (when enabled by admin)
    const codOrder: Order = {
      id: `ord-${crypto.randomUUID()}`,
      orderNumber,
      userId: sessionUserId,
      customerName,
      customerEmail,
      customerPhone: phoneCheck.formatted,
      emirate,
      area,
      buildingName,
      apartmentOrVilla,
      deliveryInstructions,
      paymentMethod: "cod",
      paymentStatus: "cod_pending",
      paymentProvider: "cod_uae",
      paymentReference: null,
      orderStatus: "confirmed",
      deliveryStatus: "awaiting_dispatch",
      couponCode: verifiedCouponCode,
      subtotalAed: pricing.subtotalAed,
      discountAed: pricing.discountAed,
      shippingFeeAed: pricing.shippingFeeAed + pricing.codFeeAed,
      vatRate: pricing.vatRatePercent,
      vatAed: pricing.vatAed,
      totalAed: pricing.totalAed,
      createdAt: new Date().toISOString(),
      items: verifiedItems,
    };

    await createOrderRecord(codOrder);
    return NextResponse.json({
      ok: true,
      orderNumber: codOrder.orderNumber,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process checkout request." },
      { status: 500 }
    );
  }
}
