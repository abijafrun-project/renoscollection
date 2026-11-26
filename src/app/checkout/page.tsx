"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AlertCircle, Banknote, CreditCard, Lock, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  calculateOrderTotals,
  formatAed,
  normalizeUaePhone,
  UAE_EMIRATES,
} from "@/lib/uae";
import type { Emirate, SavedAddress } from "@/types/ecommerce";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    locale,
    dict,
    settings,
    shippingRules,
    cart,
    cartSubtotal,
    appliedCoupon,
    discountAed,
    clearCart,
    user,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("+971 ");
  const [emirate, setEmirate] = useState<Emirate>("Dubai");
  const [area, setArea] = useState("");
  const [buildingName, setBuildingName] = useState("");
  const [apartmentOrVilla, setApartmentOrVilla] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cod">(
    settings.codEnabled ? "cod" : "card"
  );
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [gatewayConfigured, setGatewayConfigured] = useState<boolean>(false);
  const [gatewayName, setGatewayName] = useState<string>("UAE Card Gateway");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.fullName);
      setCustomerEmail((prev) => prev || user.email);
      if (user.phone) setCustomerPhone((prev) => (prev === "+971 " ? user.phone! : prev));
      fetch("/api/account/addresses")
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.addresses?.length) {
            setSavedAddresses(data.addresses);
          }
        })
        .catch(() => {});
    }
  }, [user]);

  useEffect(() => {
    fetch("/api/checkout/status")
      .then((r) => r.json())
      .then((data) => {
        setGatewayConfigured(Boolean(data.isConfigured));
        if (data.displayName) setGatewayName(data.displayName);
      })
      .catch(() => {});
  }, []);

  const pricing = useMemo(
    () =>
      calculateOrderTotals({
        subtotalAed: cartSubtotal,
        discountAed,
        emirate,
        paymentMethod,
        shippingRules,
        settings,
      }),
    [cartSubtotal, discountAed, emirate, paymentMethod, shippingRules, settings]
  );

  const selectedShippingRule = shippingRules.find((r) => r.emirate === emirate);

  function fillFromAddress(addr: SavedAddress) {
    setCustomerName(addr.recipientName);
    setCustomerPhone(addr.phone);
    setEmirate(addr.emirate);
    setArea(addr.area);
    setBuildingName(addr.buildingName);
    setApartmentOrVilla(addr.apartmentOrVilla);
    setDeliveryInstructions(addr.deliveryInstructions || "");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const phoneValidation = normalizeUaePhone(customerPhone);
    if (!phoneValidation.valid) {
      setErrorMsg("Please enter a valid UAE mobile number (e.g. +971 50 123 4567).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone: phoneValidation.formatted,
          emirate,
          area,
          buildingName,
          apartmentOrVilla,
          deliveryInstructions,
          paymentMethod,
          couponCode: appliedCoupon?.code || null,
          items: cart.map((i) => ({
            productId: i.productId,
            variantId: i.variantId,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to complete checkout.");
        return;
      }

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }

      if (data.orderNumber) {
        clearCart();
        router.push(`/orders/${encodeURIComponent(data.orderNumber)}`);
      }
    } catch {
      setErrorMsg("Network error while submitting your order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-charcoal">{dict.checkout.title}</h1>
        <p className="text-sm text-charcoal/75">{dict.cart.empty}</p>
        <Link
          href="/collections"
          className="inline-block px-7 py-3 bg-charcoal text-ivory text-xs tracking-[0.16em] uppercase"
        >
          {dict.cart.continueShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mb-8">
        {dict.checkout.title}
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          {/* Saved addresses if logged in */}
          {savedAddresses.length > 0 && (
            <div className="border border-beige bg-cream/45 p-5 space-y-3">
              <p className="text-xs tracking-[0.16em] uppercase text-gold-dark font-medium">
                Saved UAE Addresses
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {savedAddresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => fillFromAddress(addr)}
                    className="text-start p-3 border border-beige bg-white hover:border-charcoal text-xs space-y-1 transition-colors"
                  >
                    <p className="font-medium text-charcoal">
                      {addr.label} · {addr.emirate}
                    </p>
                    <p className="text-charcoal/70">
                      {addr.area}, {addr.buildingName}, {addr.apartmentOrVilla}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 1. Contact Details */}
          <section className="border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">
              {dict.checkout.contactDetails}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
                  {dict.checkout.fullName} *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
                  {dict.checkout.email} *
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
                  {dict.checkout.uaeMobile} *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+971 50 123 4567"
                  className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
                />
              </div>
            </div>
          </section>

          {/* 2. UAE Delivery Address */}
          <section className="border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">
              {dict.checkout.deliveryAddress}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
                  {dict.checkout.emirate} *
                </label>
                <select
                  value={emirate}
                  onChange={(e) => setEmirate(e.target.value as Emirate)}
                  className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
                >
                  {UAE_EMIRATES.map((em) => {
                    const rule = shippingRules.find((r) => r.emirate === em.value);
                    return (
                      <option key={em.value} value={em.value}>
                        {locale === "ar" ? em.labelAr : em.labelEn}
                        {rule ? ` (${formatAed(rule.feeAed, locale)})` : ""}
                      </option>
                    );
                  })}
                </select>
                {selectedShippingRule && (
                  <p className="text-[11px] text-gold-dark mt-1.5">
                    {dict.checkout.estimatedDelivery}:{" "}
                    {locale === "ar"
                      ? selectedShippingRule.estimatedDaysAr
                      : selectedShippingRule.estimatedDaysEn}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
                  {dict.checkout.area} *
                </label>
                <input
                  type="text"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Jumeirah 2 / Downtown Dubai"
                  className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
                  {dict.checkout.buildingName} *
                </label>
                <input
                  type="text"
                  required
                  value={buildingName}
                  onChange={(e) => setBuildingName(e.target.value)}
                  className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
                  {dict.checkout.apartmentOrVilla} *
                </label>
                <input
                  type="text"
                  required
                  value={apartmentOrVilla}
                  onChange={(e) => setApartmentOrVilla(e.target.value)}
                  className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
                  {dict.checkout.deliveryInstructions}
                </label>
                <input
                  type="text"
                  value={deliveryInstructions}
                  onChange={(e) => setDeliveryInstructions(e.target.value)}
                  className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
                />
              </div>
            </div>
          </section>

          {/* 3. Payment Method */}
          <section className="border border-beige bg-white p-6 space-y-4">
            <h2 className="font-serif text-2xl text-charcoal">
              {dict.checkout.paymentMethod}
            </h2>

            <div className="space-y-3">
              <label
                className={`block border p-4 cursor-pointer transition-colors ${
                  paymentMethod === "card"
                    ? "border-charcoal bg-ivory/70"
                    : "border-beige hover:border-charcoal/50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="mt-1 accent-charcoal"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-charcoal flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-gold-dark" />
                        {dict.checkout.cardPayment}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 border border-beige">
                        {gatewayName}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal/70 mt-1">{dict.checkout.cardDesc}</p>
                    {!gatewayConfigured && (
                      <div className="mt-2.5 p-2.5 bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{dict.checkout.gatewayNotice}</span>
                      </div>
                    )}
                  </div>
                </div>
              </label>

              {settings.codEnabled && (
                <label
                  className={`block border p-4 cursor-pointer transition-colors ${
                    paymentMethod === "cod"
                      ? "border-charcoal bg-ivory/70"
                      : "border-beige hover:border-charcoal/50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="mt-1 accent-charcoal"
                    />
                    <div className="flex-1">
                      <span className="text-sm font-medium text-charcoal flex items-center gap-2">
                        <Banknote className="w-4 h-4 text-gold-dark" />
                        {dict.checkout.codPayment}
                      </span>
                      <p className="text-xs text-charcoal/70 mt-1">{dict.checkout.codDesc}</p>
                    </div>
                  </div>
                </label>
              )}
            </div>
          </section>

          {errorMsg && (
            <div className="p-4 bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <aside className="lg:col-span-5 bg-cream/55 border border-beige p-6 space-y-5 h-fit">
          <h2 className="font-serif text-2xl text-charcoal">{dict.checkout.orderSummary}</h2>

          <div className="divide-y divide-beige/70 max-h-80 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.variantId} className="py-3 flex items-center gap-3.5">
                <div className="relative w-14 h-18 bg-white border border-beige/60 shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={locale === "ar" ? item.nameAr : item.nameEn}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-charcoal truncate">
                    {locale === "ar" ? item.nameAr : item.nameEn}
                  </p>
                  <p className="text-[11px] text-charcoal/65">
                    {locale === "ar" ? item.colorNameAr : item.colorNameEn}
                    {item.size && item.size !== "One Size" ? ` · ${item.size}` : ""} ×{" "}
                    {item.quantity}
                  </p>
                </div>
                <p className="text-xs font-medium tabular-nums">
                  {formatAed(item.unitPriceAed * item.quantity, locale)}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm border-t border-beige pt-4">
            <div className="flex justify-between">
              <span className="text-charcoal/75">{dict.cart.subtotal}</span>
              <span className="tabular-nums">{formatAed(pricing.subtotalAed, locale)}</span>
            </div>
            {pricing.discountAed > 0 && (
              <div className="flex justify-between text-emerald-800">
                <span>{dict.cart.discount}</span>
                <span className="tabular-nums">-{formatAed(pricing.discountAed, locale)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-charcoal/75">
                {dict.cart.shipping} ({emirate})
              </span>
              <span className="tabular-nums">
                {pricing.shippingFeeAed === 0
                  ? dict.cart.free
                  : formatAed(pricing.shippingFeeAed, locale)}
              </span>
            </div>
            {pricing.codFeeAed > 0 && (
              <div className="flex justify-between">
                <span className="text-charcoal/75">COD Handling Fee</span>
                <span className="tabular-nums">{formatAed(pricing.codFeeAed, locale)}</span>
              </div>
            )}
            <div className="flex justify-between text-xs text-charcoal/70">
              <span>
                {dict.checkout.vatLabel} ({pricing.vatRatePercent}%
                {settings.vatIncludedInPrices ? " included" : ""})
              </span>
              <span className="tabular-nums">{formatAed(pricing.vatAed, locale)}</span>
            </div>
            <div className="flex justify-between font-medium text-lg pt-3 border-t border-beige">
              <span>{dict.cart.total}</span>
              <span className="tabular-nums">{formatAed(pricing.totalAed, locale)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-charcoal text-ivory text-xs tracking-[0.18em] uppercase hover:bg-gold-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{submitting ? dict.checkout.processing : dict.checkout.placeOrder}</span>
          </button>

          <p className="text-[11px] text-charcoal/65 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-dark" />
            <span>Encrypted server-side checkout · Card details are never stored</span>
          </p>
        </aside>
      </form>
    </div>
  );
}
