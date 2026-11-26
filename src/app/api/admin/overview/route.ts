import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { readStore } from "@/lib/data/store";

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  const db = await readStore();

  const totalOrders = db.orders.length;
  const pendingOrders = db.orders.filter(
    (o) => o.orderStatus === "pending" || o.orderStatus === "confirmed" || o.orderStatus === "processing"
  ).length;
  const completedOrders = db.orders.filter((o) => o.orderStatus === "delivered").length;
  const totalRevenueAed = Number(
    db.orders
      .filter((o) => o.orderStatus !== "cancelled")
      .reduce((sum, o) => sum + o.totalAed, 0)
      .toFixed(2)
  );
  const totalSalesUnits = db.orders
    .filter((o) => o.orderStatus !== "cancelled")
    .reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0);

  const bestSellingProducts = [...db.products]
    .sort((a, b) => b.popularityScore - a.popularityScore)
    .slice(0, 5);

  const lowStockVariants = db.products.flatMap((p) =>
    p.variants
      .filter((v) => v.stockQuantity <= v.lowStockThreshold)
      .map((v) => ({
        productId: p.id,
        productName: p.nameEn,
        variantId: v.id,
        sku: v.sku,
        color: v.colorNameEn,
        size: v.size,
        stockQuantity: v.stockQuantity,
        threshold: v.lowStockThreshold,
      }))
  );

  const safeCustomers = db.users
    .filter((u) => u.role === "customer")
    .map(({ passwordHash: _ignored, ...rest }) => rest);

  return NextResponse.json({
    kpis: {
      totalSalesUnits,
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenueAed,
    },
    bestSellingProducts,
    lowStockVariants,
    products: db.products,
    categories: db.categories,
    collections: db.collections,
    orders: db.orders,
    coupons: db.coupons,
    shippingRules: db.shippingRules,
    settings: db.settings,
    customers: safeCustomers,
    newsletterSubscribers: db.newsletterSubscribers,
  });
}
