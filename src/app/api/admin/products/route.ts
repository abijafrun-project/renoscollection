import { NextResponse } from "next/server";
import crypto from "crypto";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { readStore, updateStore } from "@/lib/data/store";
import type { Product } from "@/types/ecommerce";

async function requireAdmin() {
  const user = await getAuthenticatedUser();
  if (!user || user.role !== "admin") return null;
  return user;
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const db = await readStore();
    const category = db.categories.find((c) => c.id === body.categoryId) || db.categories[0];
    const nameEn = String(body.nameEn || "").trim();
    const nameAr = String(body.nameAr || nameEn).trim();
    const priceAed = Number(body.priceAed || 0);

    if (!nameEn || priceAed <= 0) {
      return NextResponse.json(
        { error: "Product name and positive AED price are required." },
        { status: 400 }
      );
    }

    const id = `prod-${crypto.randomUUID().slice(0, 8)}`;
    const slug =
      String(body.slug || nameEn)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      crypto.randomInt(100, 999);

    const sku = String(body.sku || `RN-${crypto.randomInt(1000, 9999)}`);
    const imageUrl = String(body.imageUrl || "/images/products/medina-silk-sand.jpg");
    const colorNameEn = String(body.colorNameEn || "Warm Sand");
    const colorNameAr = String(body.colorNameAr || "رملي دافئ");
    const colorHex = String(body.colorHex || "#D4BEA3");
    const size = body.size ? String(body.size) : "One Size";
    const stockQuantity = Math.max(0, Number(body.stockQuantity ?? 15));

    const variantId = `var-${crypto.randomUUID().slice(0, 8)}`;

    const product: Product = {
      id,
      categoryId: category.id,
      categorySlug: category.slug,
      categoryNameEn: category.nameEn,
      categoryNameAr: category.nameAr,
      collectionSlugs: Array.isArray(body.collectionSlugs) ? body.collectionSlugs : ["everyday-collection"],
      slug,
      sku,
      nameEn,
      nameAr,
      shortDescriptionEn: String(body.shortDescriptionEn || nameEn),
      shortDescriptionAr: String(body.shortDescriptionAr || nameAr),
      descriptionEn: String(body.descriptionEn || body.shortDescriptionEn || nameEn),
      descriptionAr: String(body.descriptionAr || body.shortDescriptionAr || nameAr),
      fabricEn: String(body.fabricEn || "Premium Breathable Fabric"),
      fabricAr: String(body.fabricAr || "قماش فاخر مسامي"),
      careInstructionsEn: String(body.careInstructionsEn || "Hand wash cold. Hang dry."),
      careInstructionsAr: String(body.careInstructionsAr || "غسيل يدوي بارد."),
      priceAed,
      compareAtPriceAed: body.compareAtPriceAed ? Number(body.compareAtPriceAed) : null,
      isFeatured: Boolean(body.isFeatured),
      isBestSeller: Boolean(body.isBestSeller),
      isNewArrival: body.isNewArrival !== false,
      isActive: true,
      isDemo: false,
      popularityScore: 50,
      createdAt: new Date().toISOString(),
      variants: [
        {
          id: variantId,
          productId: id,
          sku: `${sku}-01`,
          colorNameEn,
          colorNameAr,
          colorHex,
          size,
          priceOverrideAed: null,
          isAvailable: stockQuantity > 0,
          stockQuantity,
          lowStockThreshold: 5,
        },
      ],
      images: [
        {
          id: `img-${crypto.randomUUID().slice(0, 8)}`,
          productId: id,
          variantId,
          imageUrl,
          altEn: nameEn,
          altAr: nameAr,
          sortOrder: 1,
          isPrimary: true,
        },
      ],
    };

    await updateStore((store) => {
      store.products.unshift(product);
      return store;
    });

    return NextResponse.json({ ok: true, product });
  } catch {
    return NextResponse.json({ error: "Failed to create product." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const productId = String(body.productId || "");
    if (!productId) {
      return NextResponse.json({ error: "Product ID required." }, { status: 400 });
    }

    let updated: Product | null = null;
    await updateStore((store) => {
      const p = store.products.find((item) => item.id === productId);
      if (!p) return store;

      if (body.nameEn !== undefined) p.nameEn = String(body.nameEn);
      if (body.priceAed !== undefined) p.priceAed = Math.max(1, Number(body.priceAed));
      if (body.compareAtPriceAed !== undefined) {
        p.compareAtPriceAed =
          body.compareAtPriceAed === null || body.compareAtPriceAed === ""
            ? null
            : Number(body.compareAtPriceAed);
      }
      if (body.isBestSeller !== undefined) p.isBestSeller = Boolean(body.isBestSeller);
      if (body.isNewArrival !== undefined) p.isNewArrival = Boolean(body.isNewArrival);
      if (body.isActive !== undefined) p.isActive = Boolean(body.isActive);

      if (body.variantId && body.stockQuantity !== undefined) {
        const v = p.variants.find((vr) => vr.id === body.variantId);
        if (v) {
          v.stockQuantity = Math.max(0, Number(body.stockQuantity));
          v.isAvailable = v.stockQuantity > 0;
        }
      }

      if (body.addVariant) {
        const av = body.addVariant;
        const vId = `var-${crypto.randomUUID().slice(0, 8)}`;
        const qty = Math.max(0, Number(av.stockQuantity ?? 10));
        p.variants.push({
          id: vId,
          productId: p.id,
          sku: String(av.sku || `${p.sku}-${p.variants.length + 1}`),
          colorNameEn: String(av.colorNameEn || "New Shade"),
          colorNameAr: String(av.colorNameAr || "لون جديد"),
          colorHex: String(av.colorHex || "#D8C9B6"),
          size: av.size ? String(av.size) : "One Size",
          priceOverrideAed: null,
          isAvailable: qty > 0,
          stockQuantity: qty,
          lowStockThreshold: 5,
        });
        if (av.imageUrl) {
          p.images.push({
            id: `img-${crypto.randomUUID().slice(0, 8)}`,
            productId: p.id,
            variantId: vId,
            imageUrl: String(av.imageUrl),
            altEn: `${p.nameEn} - ${av.colorNameEn}`,
            altAr: p.nameAr,
            sortOrder: p.images.length + 1,
            isPrimary: false,
          });
        }
      }

      updated = p;
      return store;
    });

    return NextResponse.json({ ok: true, product: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update product." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Product ID required." }, { status: 400 });

  await updateStore((store) => {
    store.products = store.products.filter((p) => p.id !== id);
    return store;
  });

  return NextResponse.json({ ok: true });
}
