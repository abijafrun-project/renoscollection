"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  BarChart3,
  Package,
  Printer,
  Settings,
  ShoppingCart,
  Tag,
  Trash2,
  Upload,
  Users,
  Image as ImageIcon,
} from "lucide-react";
import { formatAed } from "@/lib/uae";
import type {
  Category,
  Collection,
  Coupon,
  DeliveryStatus,
  NewsletterSubscriber,
  Order,
  OrderStatus,
  Product,
  ShippingRule,
  StoreSettings,
  UserProfile,
} from "@/types/ecommerce";

interface AdminOverviewData {
  kpis: {
    totalSalesUnits: number;
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    totalRevenueAed: number;
  };
  bestSellingProducts: Product[];
  lowStockVariants: {
    productId: string;
    productName: string;
    variantId: string;
    sku: string;
    color: string;
    size: string | null;
    stockQuantity: number;
    threshold: number;
  }[];
  products: Product[];
  categories: Category[];
  collections: Collection[];
  orders: Order[];
  coupons: Coupon[];
  shippingRules: ShippingRule[];
  settings: StoreSettings;
  customers: UserProfile[];
  newsletterSubscribers: NewsletterSubscriber[];
}

type AdminTab =
  | "overview"
  | "products"
  | "orders"
  | "coupons"
  | "shipping"
  | "banners"
  | "customers";

export function AdminDashboardClient() {
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Add Product form state
  const [newName, setNewName] = useState("");
  const [newNameAr, setNewNameAr] = useState("");
  const [newPrice, setNewPrice] = useState("120");
  const [newComparePrice, setNewComparePrice] = useState("");
  const [newCategoryId, setNewCategoryId] = useState("cat-silk-hijabs");
  const [newFabric, setNewFabric] = useState("100% Medina Silk-Touch Viscose");
  const [newColor, setNewColor] = useState("Warm Sand");
  const [newHex, setNewHex] = useState("#D4BEA3");
  const [newSize, setNewSize] = useState("One Size");
  const [newStock, setNewStock] = useState("20");
  const [newImageUrl, setNewImageUrl] = useState("/images/products/medina-silk-sand.jpg");
  const [uploading, setUploading] = useState(false);

  // Add Coupon state
  const [couponCode, setCouponCode] = useState("");
  const [couponType, setCouponType] = useState<"percentage" | "fixed_aed">("percentage");
  const [couponVal, setCouponVal] = useState("15");
  const [couponMin, setCouponMin] = useState("200");

  // Add Category state
  const [catNameEn, setCatNameEn] = useState("");
  const [catNameAr, setCatNameAr] = useState("");

  async function loadOverview() {
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      setData(json);
    }
  }

  useEffect(() => {
    loadOverview();
  }, []);

  function flash(msg: string) {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3000);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (res.ok && json.url) {
        setNewImageUrl(json.url);
        flash(`Image uploaded (${json.storage}).`);
      } else {
        flash(json.error || "Upload failed.");
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleAddProduct(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nameEn: newName,
        nameAr: newNameAr || newName,
        priceAed: Number(newPrice),
        compareAtPriceAed: newComparePrice ? Number(newComparePrice) : null,
        categoryId: newCategoryId,
        fabricEn: newFabric,
        colorNameEn: newColor,
        colorHex: newHex,
        size: newSize,
        stockQuantity: Number(newStock),
        imageUrl: newImageUrl,
      }),
    });
    if (res.ok) {
      setNewName("");
      setNewNameAr("");
      setNewComparePrice("");
      await loadOverview();
      flash("Product created and published to catalog.");
    }
  }

  async function handleUpdateProduct(
    productId: string,
    payload: Record<string, unknown>
  ) {
    const res = await fetch("/api/admin/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, ...payload }),
    });
    if (res.ok) {
      await loadOverview();
      flash("Catalog updated.");
    }
  }

  async function handleDeleteProduct(productId: string) {
    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(productId)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadOverview();
      flash("Product removed.");
    }
  }

  async function handleUpdateOrder(
    orderId: string,
    orderStatus: OrderStatus,
    deliveryStatus: DeliveryStatus
  ) {
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, orderStatus, deliveryStatus }),
    });
    if (res.ok) {
      await loadOverview();
      flash("Order status updated.");
    }
  }

  async function handleSaveSettings(patch: Record<string, unknown>) {
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      await loadOverview();
      flash("Store settings saved.");
    }
  }

  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-xs uppercase tracking-widest text-charcoal/60">
        Loading RENOS Admin Atelier...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-beige pb-6">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-gold-dark">
            ADMINISTRATION · DUBAI, UAE
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">
            RENOS Store Operations
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {statusMsg && (
            <span className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 px-3 py-1.5">
              {statusMsg}
            </span>
          )}
          <Link
            href="/"
            className="px-4 py-2 border border-beige hover:border-charcoal text-xs uppercase tracking-wider"
          >
            View Storefront
          </Link>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-beige">
        {[
          { key: "overview", label: "Overview", icon: BarChart3 },
          { key: "products", label: `Products (${data.products.length})`, icon: Package },
          { key: "orders", label: `Orders (${data.orders.length})`, icon: ShoppingCart },
          { key: "coupons", label: "Coupons", icon: Tag },
          { key: "shipping", label: "UAE Shipping & VAT", icon: Settings },
          { key: "banners", label: "Banners & Collections", icon: ImageIcon },
          { key: "customers", label: "Customers & Newsletter", icon: Users },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key as AdminTab)}
              className={`px-4 py-3 text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 border-b-2 transition-colors ${
                active
                  ? "border-charcoal text-charcoal font-medium"
                  : "border-transparent text-charcoal/65 hover:text-charcoal"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. OVERVIEW */}
      {tab === "overview" && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: "Total Revenue", value: formatAed(data.kpis.totalRevenueAed) },
              { label: "Total Orders", value: String(data.kpis.totalOrders) },
              { label: "Pending Orders", value: String(data.kpis.pendingOrders) },
              { label: "Completed Orders", value: String(data.kpis.completedOrders) },
              { label: "Units Sold", value: String(data.kpis.totalSalesUnits) },
            ].map((card) => (
              <div key={card.label} className="border border-beige bg-white p-5 space-y-1">
                <p className="text-[11px] uppercase tracking-wider text-charcoal/60">
                  {card.label}
                </p>
                <p className="font-serif text-2xl sm:text-3xl text-charcoal tabular-nums">
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-beige bg-white p-6 space-y-4">
              <h2 className="font-serif text-2xl text-charcoal">Best-Selling Pieces</h2>
              <div className="divide-y divide-beige/60">
                {data.bestSellingProducts.map((p) => (
                  <div key={p.id} className="py-3 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium text-charcoal">{p.nameEn}</p>
                      <p className="text-xs text-charcoal/65">{p.categoryNameEn}</p>
                    </div>
                    <div className="text-end">
                      <p className="tabular-nums font-medium">{formatAed(p.priceAed)}</p>
                      <p className="text-[11px] text-gold-dark">
                        Score: {p.popularityScore}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-beige bg-white p-6 space-y-4">
              <h2 className="font-serif text-2xl text-charcoal flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <span>Low-Stock Alerts ({data.lowStockVariants.length})</span>
              </h2>
              {data.lowStockVariants.length === 0 ? (
                <p className="text-sm text-charcoal/70">All variants are well stocked.</p>
              ) : (
                <div className="divide-y divide-beige/60">
                  {data.lowStockVariants.map((v) => (
                    <div
                      key={v.variantId}
                      className="py-3 flex items-center justify-between text-sm"
                    >
                      <div>
                        <p className="font-medium text-charcoal">{v.productName}</p>
                        <p className="text-xs text-charcoal/65">
                          {v.color} {v.size ? `· ${v.size}` : ""} · {v.sku}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2.5 py-1 tabular-nums ${
                          v.stockQuantity === 0
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}
                      >
                        {v.stockQuantity} left
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. PRODUCTS & CATEGORIES */}
      {tab === "products" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddProduct}
              className="lg:col-span-5 border border-beige bg-white p-6 space-y-4 h-fit"
            >
              <h2 className="font-serif text-2xl text-charcoal">Add New Product</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Product Name (EN) *"
                  className="border border-beige px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={newNameAr}
                  onChange={(e) => setNewNameAr(e.target.value)}
                  placeholder="اسم المنتج (AR)"
                  className="border border-beige px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  required
                  min={1}
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="Price AED *"
                  className="border border-beige px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  value={newComparePrice}
                  onChange={(e) => setNewComparePrice(e.target.value)}
                  placeholder="Previous Price (Sale)"
                  className="border border-beige px-3 py-2 text-xs"
                />
                <select
                  value={newCategoryId}
                  onChange={(e) => setNewCategoryId(e.target.value)}
                  className="border border-beige px-3 py-2 text-xs bg-white sm:col-span-2"
                >
                  {data.categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.nameEn}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={newFabric}
                  onChange={(e) => setNewFabric(e.target.value)}
                  placeholder="Fabric Details"
                  className="border border-beige px-3 py-2 text-xs sm:col-span-2"
                />
                <input
                  type="text"
                  value={newColor}
                  onChange={(e) => setNewColor(e.target.value)}
                  placeholder="Colour Name"
                  className="border border-beige px-3 py-2 text-xs"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={newHex}
                    onChange={(e) => setNewHex(e.target.value)}
                    className="w-9 h-8 border border-beige"
                  />
                  <input
                    type="text"
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value)}
                    placeholder="Size (One Size / 54 / M)"
                    className="flex-1 border border-beige px-3 py-2 text-xs"
                  />
                </div>
                <input
                  type="number"
                  min={0}
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  placeholder="Initial Stock"
                  className="border border-beige px-3 py-2 text-xs"
                />
                <label className="border border-beige px-3 py-2 text-xs flex items-center gap-2 cursor-pointer hover:bg-cream">
                  <Upload className="w-3.5 h-3.5 text-gold-dark" />
                  <span>{uploading ? "Uploading..." : "Upload Image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <input
                type="text"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="Image URL"
                className="w-full border border-beige px-3 py-2 text-xs"
              />

              <button
                type="submit"
                className="w-full py-3 bg-charcoal text-ivory text-xs uppercase tracking-[0.16em] hover:bg-gold-dark transition-colors"
              >
                Publish Product
              </button>

              {/* Quick Category Add */}
              <div className="border-t border-beige pt-4 space-y-2">
                <p className="text-xs uppercase tracking-wider text-charcoal/70">
                  Add Category
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={catNameEn}
                    onChange={(e) => setCatNameEn(e.target.value)}
                    placeholder="Category (EN)"
                    className="flex-1 border border-beige px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    value={catNameAr}
                    onChange={(e) => setCatNameAr(e.target.value)}
                    placeholder="الفئة (AR)"
                    className="flex-1 border border-beige px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!catNameEn.trim()) return;
                      handleSaveSettings({
                        addCategory: { nameEn: catNameEn, nameAr: catNameAr || catNameEn },
                      });
                      setCatNameEn("");
                      setCatNameAr("");
                    }}
                    className="px-3 py-1.5 border border-charcoal text-xs uppercase"
                  >
                    Add
                  </button>
                </div>
              </div>
            </form>

            {/* Product List & Inline Price/Stock Editor */}
            <div className="lg:col-span-7 space-y-4">
              {data.products.map((product) => {
                const thumb =
                  product.images.find((i) => i.isPrimary)?.imageUrl ||
                  product.images[0]?.imageUrl ||
                  "/images/products/medina-silk-sand.jpg";
                return (
                  <div
                    key={product.id}
                    className="border border-beige bg-white p-4 space-y-3"
                  >
                    <div className="flex items-start gap-4">
                      <div className="relative w-16 h-20 bg-cream shrink-0">
                        <Image
                          src={thumb}
                          alt={product.nameEn}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-medium text-sm text-charcoal">
                              {product.nameEn}
                            </p>
                            <p className="text-xs text-charcoal/60">
                              {product.categoryNameEn} · {product.sku}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product.id)}
                            aria-label="Delete product"
                            className="text-charcoal/45 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                          <label className="flex items-center gap-1.5">
                            <span>AED:</span>
                            <input
                              type="number"
                              defaultValue={product.priceAed}
                              onBlur={(e) =>
                                handleUpdateProduct(product.id, {
                                  priceAed: Number(e.target.value),
                                })
                              }
                              className="w-20 border border-beige px-2 py-1 text-xs"
                            />
                          </label>
                          <label className="flex items-center gap-1.5">
                            <span>Was:</span>
                            <input
                              type="number"
                              defaultValue={product.compareAtPriceAed ?? ""}
                              onBlur={(e) =>
                                handleUpdateProduct(product.id, {
                                  compareAtPriceAed: e.target.value
                                    ? Number(e.target.value)
                                    : null,
                                })
                              }
                              placeholder="-"
                              className="w-20 border border-beige px-2 py-1 text-xs"
                            />
                          </label>
                          <label className="flex items-center gap-1 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={product.isBestSeller}
                              onChange={(e) =>
                                handleUpdateProduct(product.id, {
                                  isBestSeller: e.target.checked,
                                })
                              }
                            />
                            <span>Best Seller</span>
                          </label>
                          <label className="flex items-center gap-1 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={product.isNewArrival}
                              onChange={(e) =>
                                handleUpdateProduct(product.id, {
                                  isNewArrival: e.target.checked,
                                })
                              }
                            />
                            <span>New</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Variant Stock Matrix */}
                    <div className="border-t border-beige/60 pt-2 flex flex-wrap gap-3">
                      {product.variants.map((v) => (
                        <div
                          key={v.id}
                          className="flex items-center gap-2 text-[11px] bg-ivory/70 border border-beige px-2.5 py-1"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: v.colorHex }}
                          />
                          <span>
                            {v.colorNameEn}
                            {v.size && v.size !== "One Size" ? ` (${v.size})` : ""}
                          </span>
                          <input
                            type="number"
                            min={0}
                            defaultValue={v.stockQuantity}
                            onBlur={(e) =>
                              handleUpdateProduct(product.id, {
                                variantId: v.id,
                                stockQuantity: Number(e.target.value),
                              })
                            }
                            className="w-12 border border-beige bg-white px-1.5 py-0.5 text-[11px]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. ORDERS & INVOICES */}
      {tab === "orders" && (
        <div className="space-y-4">
          {data.orders.length === 0 ? (
            <div className="border border-beige bg-white p-12 text-center text-sm text-charcoal/70">
              No orders placed yet. Place an order via UAE Checkout to manage fulfillment here.
            </div>
          ) : (
            data.orders.map((order) => (
              <div key={order.id} className="border border-beige bg-white p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-beige/60 pb-4">
                  <div>
                    <p className="font-medium text-charcoal">
                      {order.orderNumber} · {order.customerName}
                    </p>
                    <p className="text-xs text-charcoal/65">
                      {order.customerEmail} · {order.customerPhone} · {order.area},{" "}
                      {order.emirate}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <select
                      value={order.orderStatus}
                      onChange={(e) =>
                        handleUpdateOrder(
                          order.id,
                          e.target.value as OrderStatus,
                          order.deliveryStatus
                        )
                      }
                      className="border border-beige px-2.5 py-1.5 bg-white"
                    >
                      {["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].map(
                        (s) => (
                          <option key={s} value={s}>
                            Order: {s}
                          </option>
                        )
                      )}
                    </select>

                    <select
                      value={order.deliveryStatus}
                      onChange={(e) =>
                        handleUpdateOrder(
                          order.id,
                          order.orderStatus,
                          e.target.value as DeliveryStatus
                        )
                      }
                      className="border border-beige px-2.5 py-1.5 bg-white"
                    >
                      {[
                        "awaiting_dispatch",
                        "packed",
                        "out_for_delivery",
                        "delivered",
                        "returned",
                      ].map((d) => (
                        <option key={d} value={d}>
                          Delivery: {d.replace(/_/g, " ")}
                        </option>
                      ))}
                    </select>

                    <span className="font-medium text-sm tabular-nums">
                      {formatAed(order.totalAed)}
                    </span>

                    <Link
                      href={`/admin/orders/${order.id}/invoice`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Invoice</span>
                    </Link>
                  </div>
                </div>

                <div className="text-xs text-charcoal/75 space-y-1">
                  {order.items.map((item) => (
                    <p key={item.id}>
                      • {item.productNameEn} ({item.variantLabel}) × {item.quantity} —{" "}
                      {formatAed(item.lineTotalAed)}
                    </p>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* 4. COUPONS */}
      {tab === "coupons" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSaveSettings({
                addCoupon: {
                  code: couponCode,
                  discountType: couponType,
                  discountValue: Number(couponVal),
                  minOrderAed: Number(couponMin),
                },
              });
              setCouponCode("");
            }}
            className="lg:col-span-4 border border-beige bg-white p-6 space-y-4 h-fit"
          >
            <h2 className="font-serif text-2xl text-charcoal">Create Coupon</h2>
            <input
              type="text"
              required
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Code (e.g. EID20)"
              className="w-full border border-beige px-3 py-2 text-xs uppercase"
            />
            <select
              value={couponType}
              onChange={(e) => setCouponType(e.target.value as "percentage" | "fixed_aed")}
              className="w-full border border-beige px-3 py-2 text-xs bg-white"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="fixed_aed">Fixed AED Discount</option>
            </select>
            <input
              type="number"
              required
              min={1}
              value={couponVal}
              onChange={(e) => setCouponVal(e.target.value)}
              placeholder="Value"
              className="w-full border border-beige px-3 py-2 text-xs"
            />
            <input
              type="number"
              min={0}
              value={couponMin}
              onChange={(e) => setCouponMin(e.target.value)}
              placeholder="Minimum Order (AED)"
              className="w-full border border-beige px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full py-3 bg-charcoal text-ivory text-xs uppercase tracking-wider"
            >
              Create Promo Code
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {data.coupons.map((c) => (
              <div
                key={c.id}
                className="border border-beige bg-white p-4 flex items-center justify-between text-sm"
              >
                <div>
                  <p className="font-medium text-charcoal">{c.code}</p>
                  <p className="text-xs text-charcoal/65">
                    {c.discountType === "percentage"
                      ? `${c.discountValue}% off`
                      : `AED ${c.discountValue} off`}{" "}
                    · Min order AED {c.minOrderAed} · Used {c.timesUsed} times
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => handleSaveSettings({ toggleCouponId: c.id })}
                    className={`px-3 py-1 border ${
                      c.isActive
                        ? "border-emerald-700 text-emerald-800"
                        : "border-beige text-charcoal/50"
                    }`}
                  >
                    {c.isActive ? "Active" : "Paused"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveSettings({ deleteCouponId: c.id })}
                    className="text-charcoal/50 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. UAE SHIPPING, VAT & WHATSAPP */}
      {tab === "shipping" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">
              UAE Pricing, VAT & Checkout Rules
            </h2>
            <div className="space-y-3 text-xs">
              <label className="block">
                <span className="uppercase tracking-wider text-charcoal/70">
                  Free UAE Delivery Threshold (AED)
                </span>
                <input
                  type="number"
                  defaultValue={data.settings.freeShippingThresholdAed}
                  onBlur={(e) =>
                    handleSaveSettings({
                      settings: { freeShippingThresholdAed: Number(e.target.value) },
                    })
                  }
                  className="mt-1 w-full border border-beige px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="uppercase tracking-wider text-charcoal/70">
                  UAE VAT Rate (%)
                </span>
                <input
                  type="number"
                  step="0.5"
                  defaultValue={data.settings.vatRatePercent}
                  onBlur={(e) =>
                    handleSaveSettings({
                      settings: { vatRatePercent: Number(e.target.value) },
                    })
                  }
                  className="mt-1 w-full border border-beige px-3 py-2 text-sm"
                />
              </label>

              <label className="flex items-center gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.settings.vatIncludedInPrices}
                  onChange={(e) =>
                    handleSaveSettings({
                      settings: { vatIncludedInPrices: e.target.checked },
                    })
                  }
                />
                <span>Display prices inclusive of VAT</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={data.settings.codEnabled}
                  onChange={(e) =>
                    handleSaveSettings({
                      settings: { codEnabled: e.target.checked },
                    })
                  }
                />
                <span>Enable Cash on Delivery (COD) in UAE Checkout</span>
              </label>

              <label className="block pt-2">
                <span className="uppercase tracking-wider text-charcoal/70">
                  WhatsApp Business Number (without +)
                </span>
                <input
                  type="text"
                  defaultValue={data.settings.whatsappBusinessNumber}
                  onBlur={(e) =>
                    handleSaveSettings({
                      settings: { whatsappBusinessNumber: e.target.value.trim() },
                    })
                  }
                  className="mt-1 w-full border border-beige px-3 py-2 text-sm"
                />
              </label>
            </div>
          </div>

          <div className="lg:col-span-7 border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">Emirate Shipping Fees</h2>
            <div className="divide-y divide-beige/70">
              {data.shippingRules.map((rule, idx) => (
                <div
                  key={rule.emirate}
                  className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-xs"
                >
                  <span className="font-medium text-sm text-charcoal">{rule.emirate}</span>
                  <input
                    type="number"
                    defaultValue={rule.feeAed}
                    onBlur={(e) => {
                      const next = [...data.shippingRules];
                      next[idx] = { ...rule, feeAed: Number(e.target.value) };
                      handleSaveSettings({ shippingRules: next });
                    }}
                    className="border border-beige px-2.5 py-1.5"
                  />
                  <input
                    type="text"
                    defaultValue={rule.estimatedDaysEn}
                    onBlur={(e) => {
                      const next = [...data.shippingRules];
                      next[idx] = { ...rule, estimatedDaysEn: e.target.value };
                      handleSaveSettings({ shippingRules: next });
                    }}
                    className="border border-beige px-2.5 py-1.5"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. BANNERS & HOMEPAGE COLLECTIONS */}
      {tab === "banners" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">
              Hero & Promotional Banners
            </h2>
            <div className="space-y-3 text-xs">
              <label className="block">
                <span className="uppercase tracking-wider text-charcoal/70">
                  Hero Headline
                </span>
                <input
                  type="text"
                  defaultValue={data.settings.banners.hero.headlineEn}
                  onBlur={(e) =>
                    handleSaveSettings({
                      settings: {
                        banners: {
                          ...data.settings.banners,
                          hero: {
                            ...data.settings.banners.hero,
                            headlineEn: e.target.value,
                          },
                        },
                      },
                    })
                  }
                  className="mt-1 w-full border border-beige px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="uppercase tracking-wider text-charcoal/70">
                  Promotional Banner Headline
                </span>
                <input
                  type="text"
                  defaultValue={data.settings.banners.promo.headlineEn}
                  onBlur={(e) =>
                    handleSaveSettings({
                      settings: {
                        banners: {
                          ...data.settings.banners,
                          promo: {
                            ...data.settings.banners.promo,
                            headlineEn: e.target.value,
                          },
                        },
                      },
                    })
                  }
                  className="mt-1 w-full border border-beige px-3 py-2 text-sm"
                />
              </label>

              <label className="block">
                <span className="uppercase tracking-wider text-charcoal/70">
                  Primary Announcement Text
                </span>
                <input
                  type="text"
                  defaultValue={data.settings.announcements[0]?.en || ""}
                  onBlur={(e) => {
                    const next = [...data.settings.announcements];
                    if (next[0]) {
                      next[0] = { ...next[0], en: e.target.value };
                      handleSaveSettings({ settings: { announcements: next } });
                    }
                  }}
                  className="mt-1 w-full border border-beige px-3 py-2 text-sm"
                />
              </label>
            </div>
          </div>

          <div className="border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">Homepage Collections</h2>
            <div className="divide-y divide-beige/70">
              {data.collections.map((col) => (
                <div
                  key={col.id}
                  className="py-3 flex items-center justify-between text-sm"
                >
                  <div>
                    <p className="font-medium text-charcoal">{col.nameEn}</p>
                    <p className="text-xs text-charcoal/65">{col.subtitleEn}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSaveSettings({ toggleCollectionId: col.id })}
                    className={`px-3 py-1 text-xs border ${
                      col.showOnHomepage
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-beige text-charcoal/60"
                    }`}
                  >
                    {col.showOnHomepage ? "Shown on Home" : "Hidden"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 7. CUSTOMERS & NEWSLETTER */}
      {tab === "customers" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">
              Registered Customers ({data.customers.length})
            </h2>
            <div className="divide-y divide-beige/60">
              {data.customers.map((c) => (
                <div key={c.id} className="py-3 text-sm">
                  <p className="font-medium text-charcoal">{c.fullName}</p>
                  <p className="text-xs text-charcoal/65">
                    {c.email} {c.phone ? `· ${c.phone}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">
              Newsletter Subscribers ({data.newsletterSubscribers.length})
            </h2>
            {data.newsletterSubscribers.length === 0 ? (
              <p className="text-sm text-charcoal/65">No subscribers recorded yet.</p>
            ) : (
              <div className="divide-y divide-beige/60">
                {data.newsletterSubscribers.map((s) => (
                  <div key={s.id} className="py-2.5 flex justify-between text-xs">
                    <span className="text-charcoal font-medium">{s.email}</span>
                    <span className="uppercase text-charcoal/60">{s.language}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
