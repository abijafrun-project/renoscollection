"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, MapPin, Package, Heart, User as UserIcon, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatAed, UAE_EMIRATES } from "@/lib/uae";
import { ProductCard } from "@/components/product/ProductCard";
import type { Emirate, Order, Product, SavedAddress } from "@/types/ecommerce";

export default function AccountPage() {
  const router = useRouter();
  const { user, refreshUser, wishlistIds, locale } = useStore();
  const [tab, setTab] = useState<"orders" | "addresses" | "wishlist" | "profile">("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Profile edit
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [profileMsg, setProfileMsg] = useState<string | null>(null);

  // New Address
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrEmirate, setAddrEmirate] = useState<Emirate>("Dubai");
  const [addrArea, setAddrArea] = useState("");
  const [addrBuilding, setAddrBuilding] = useState("");
  const [addrApt, setAddrApt] = useState("");
  const [addrPhone, setAddrPhone] = useState("+971 ");
  const [addrErr, setAddrErr] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("tab");
    if (t === "wishlist" || t === "addresses" || t === "profile") setTab(t);

    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!user) return;
    setFullName(user.fullName);
    setPhone(user.phone || "+971 ");
    setAddrPhone(user.phone || "+971 ");

    fetch("/api/account/orders")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setOrders(d.orders || []))
      .catch(() => {});

    fetch("/api/account/addresses")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setAddresses(d.addresses || []))
      .catch(() => {});
  }, [user]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    await refreshUser();
    router.push("/");
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileMsg(null);
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, phone, preferredLanguage: locale }),
    });
    const data = await res.json();
    if (!res.ok) {
      setProfileMsg(data.error || "Update failed.");
    } else {
      setProfileMsg("Profile updated.");
      await refreshUser();
    }
  }

  async function handleAddAddress(e: React.FormEvent) {
    e.preventDefault();
    setAddrErr(null);
    const res = await fetch("/api/account/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: addrLabel,
        recipientName: user?.fullName || "Customer",
        phone: addrPhone,
        emirate: addrEmirate,
        area: addrArea,
        buildingName: addrBuilding,
        apartmentOrVilla: addrApt,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAddrErr(data.error || "Unable to save address.");
      return;
    }
    setAddresses((prev) => [...prev, data.address]);
    setAddrArea("");
    setAddrBuilding("");
    setAddrApt("");
  }

  async function handleDeleteAddress(id: string) {
    await fetch(`/api/account/addresses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  if (!user && tab !== "wishlist") {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-serif text-3xl text-charcoal">My Account</h1>
        <p className="text-sm text-charcoal/75">
          Sign in to view your order history, saved UAE addresses, and profile settings.
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/auth/login"
            className="px-7 py-3 bg-charcoal text-ivory text-xs tracking-[0.16em] uppercase"
          >
            Sign In
          </Link>
          <Link
            href="/auth/register"
            className="px-7 py-3 border border-charcoal text-charcoal text-xs tracking-[0.16em] uppercase"
          >
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-beige pb-6 mb-8">
        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold-dark">
            CLIENT PORTAL · UAE
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">
            {user ? `Welcome, ${user.fullName}` : "Saved Wishlist"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="px-4 py-2 bg-gold-dark text-white text-xs tracking-wider uppercase"
            >
              Open Admin Dashboard
            </Link>
          )}
          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 border border-beige hover:border-charcoal text-xs uppercase tracking-wider"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-beige mb-8">
        {[
          { key: "orders", label: "Order History", icon: Package },
          { key: "addresses", label: "Saved Addresses", icon: MapPin },
          { key: "wishlist", label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
          { key: "profile", label: "Profile", icon: UserIcon },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key as typeof tab)}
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

      {/* Tab Content */}
      {tab === "orders" && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="border border-beige bg-cream/40 p-10 text-center space-y-3">
              <p className="text-sm text-charcoal/75">You have not placed any orders yet.</p>
              <Link
                href="/collections"
                className="inline-block px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-wider"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="border border-beige bg-white p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-beige/70 pb-4">
                  <div>
                    <p className="font-medium text-charcoal">{order.orderNumber}</p>
                    <p className="text-xs text-charcoal/65">
                      {new Date(order.createdAt).toLocaleDateString()} · {order.emirate}, UAE
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="px-2.5 py-1 bg-cream uppercase tracking-wider">
                      {order.orderStatus}
                    </span>
                    <span className="font-medium text-sm tabular-nums">
                      {formatAed(order.totalAed)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedOrder(selectedOrder?.id === order.id ? null : order)
                      }
                      className="underline text-gold-dark"
                    >
                      {selectedOrder?.id === order.id ? "Hide Details" : "View Details"}
                    </button>
                  </div>
                </div>

                {selectedOrder?.id === order.id && (
                  <div className="space-y-3 text-sm pt-2">
                    <p className="text-xs text-charcoal/75">
                      Delivery: {order.apartmentOrVilla}, {order.buildingName}, {order.area},{" "}
                      {order.emirate} · {order.customerPhone}
                    </p>
                    <div className="divide-y divide-beige/50">
                      {order.items.map((item) => (
                        <div key={item.id} className="py-2 flex justify-between text-xs">
                          <span>
                            {item.productNameEn} ({item.variantLabel}) × {item.quantity}
                          </span>
                          <span className="tabular-nums">{formatAed(item.lineTotalAed)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === "addresses" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            {addresses.length === 0 ? (
              <p className="text-sm text-charcoal/70 border border-beige p-6 bg-cream/30">
                No saved UAE addresses yet.
              </p>
            ) : (
              addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="border border-beige bg-white p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1 text-sm">
                    <p className="font-medium text-charcoal">
                      {addr.label} · {addr.emirate}
                    </p>
                    <p className="text-charcoal/80">
                      {addr.apartmentOrVilla}, {addr.buildingName}, {addr.area}
                    </p>
                    <p className="text-xs text-charcoal/65">{addr.phone}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(addr.id)}
                    aria-label="Delete address"
                    className="text-charcoal/50 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleAddAddress}
            className="lg:col-span-5 border border-beige bg-white p-6 space-y-3 h-fit"
          >
            <h2 className="font-serif text-xl text-charcoal">Add UAE Address</h2>
            <input
              type="text"
              required
              value={addrLabel}
              onChange={(e) => setAddrLabel(e.target.value)}
              placeholder="Label (Home / Office)"
              className="w-full border border-beige px-3 py-2 text-xs"
            />
            <select
              value={addrEmirate}
              onChange={(e) => setAddrEmirate(e.target.value as Emirate)}
              className="w-full border border-beige px-3 py-2 text-xs bg-white"
            >
              {UAE_EMIRATES.map((em) => (
                <option key={em.value} value={em.value}>
                  {em.labelEn}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={addrArea}
              onChange={(e) => setAddrArea(e.target.value)}
              placeholder="Area / Community"
              className="w-full border border-beige px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={addrBuilding}
              onChange={(e) => setAddrBuilding(e.target.value)}
              placeholder="Building / Street Name"
              className="w-full border border-beige px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={addrApt}
              onChange={(e) => setAddrApt(e.target.value)}
              placeholder="Apartment / Villa Number"
              className="w-full border border-beige px-3 py-2 text-xs"
            />
            <input
              type="tel"
              required
              value={addrPhone}
              onChange={(e) => setAddrPhone(e.target.value)}
              placeholder="+971 50 123 4567"
              className="w-full border border-beige px-3 py-2 text-xs"
            />
            {addrErr && <p className="text-xs text-red-700">{addrErr}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-charcoal text-ivory text-xs uppercase tracking-wider"
            >
              Save Address
            </button>
          </form>
        </div>
      )}

      {tab === "wishlist" && (
        <div>
          {wishlistProducts.length === 0 ? (
            <div className="border border-beige bg-cream/40 p-10 text-center space-y-3">
              <p className="text-sm text-charcoal/75">Your wishlist is currently empty.</p>
              <Link
                href="/collections"
                className="inline-block px-6 py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-wider"
              >
                Browse Pieces
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {wishlistProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "profile" && user && (
        <form
          onSubmit={handleSaveProfile}
          className="max-w-lg border border-beige bg-white p-6 space-y-4"
        >
          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1">
              Email
            </label>
            <input
              type="email"
              disabled
              value={user.email}
              className="w-full border border-beige px-3 py-2 text-sm bg-cream/50 text-charcoal/60"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border border-beige px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1">
              UAE Mobile (+971 5x xxx xxxx)
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-beige px-3 py-2 text-sm"
            />
          </div>
          {profileMsg && <p className="text-xs text-emerald-800">{profileMsg}</p>}
          <button
            type="submit"
            className="px-6 py-3 bg-charcoal text-ivory text-xs uppercase tracking-wider"
          >
            Save Profile
          </button>
        </form>
      )}
    </div>
  );
}
