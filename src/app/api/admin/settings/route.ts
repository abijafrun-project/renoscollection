import { NextResponse } from "next/server";
import crypto from "crypto";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { updateStore } from "@/lib/data/store";

export async function PATCH(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const db = await updateStore((store) => {
      if (body.settings) {
        store.settings = { ...store.settings, ...body.settings };
      }

      if (Array.isArray(body.shippingRules)) {
        store.shippingRules = body.shippingRules;
      }

      if (body.addCoupon) {
        const c = body.addCoupon;
        store.coupons.push({
          id: `coup-${crypto.randomUUID().slice(0, 8)}`,
          code: String(c.code || "").trim().toUpperCase(),
          descriptionEn: String(c.descriptionEn || "Promotional privilege"),
          descriptionAr: String(c.descriptionAr || "خصم ترويجي"),
          discountType: c.discountType === "fixed_aed" ? "fixed_aed" : "percentage",
          discountValue: Number(c.discountValue || 10),
          minOrderAed: Number(c.minOrderAed || 0),
          maxUses: c.maxUses ? Number(c.maxUses) : null,
          timesUsed: 0,
          expiresAt: null,
          isActive: true,
        });
      }

      if (body.toggleCouponId) {
        const target = store.coupons.find((c) => c.id === body.toggleCouponId);
        if (target) target.isActive = !target.isActive;
      }

      if (body.deleteCouponId) {
        store.coupons = store.coupons.filter((c) => c.id !== body.deleteCouponId);
      }

      if (body.toggleCollectionId) {
        const col = store.collections.find((c) => c.id === body.toggleCollectionId);
        if (col) col.showOnHomepage = !col.showOnHomepage;
      }

      if (body.addCategory) {
        const cat = body.addCategory;
        store.categories.push({
          id: `cat-${crypto.randomUUID().slice(0, 8)}`,
          parentId: cat.parentId || null,
          slug: String(cat.nameEn || "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-"),
          nameEn: String(cat.nameEn),
          nameAr: String(cat.nameAr || cat.nameEn),
          sortOrder: store.categories.length + 1,
          isActive: true,
        });
      }

      return store;
    });

    return NextResponse.json({
      ok: true,
      settings: db.settings,
      shippingRules: db.shippingRules,
      coupons: db.coupons,
      collections: db.collections,
      categories: db.categories,
    });
  } catch {
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}
