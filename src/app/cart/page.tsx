"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatAed } from "@/lib/uae";

export default function CartPage() {
  const {
    locale,
    dict,
    settings,
    cart,
    cartSubtotal,
    appliedCoupon,
    discountAed,
    applyCoupon,
    removeCoupon,
    removeFromCart,
    updateQuantity,
  } = useStore();

  const [promoCode, setPromoCode] = useState("");
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  const [promoErr, setPromoErr] = useState(false);

  const discountedSubtotal = Math.max(0, cartSubtotal - discountAed);
  const remaining = Math.max(0, settings.freeShippingThresholdAed - discountedSubtotal);

  async function handleApply(e: React.FormEvent) {
    e.preventDefault();
    if (!promoCode.trim()) return;
    const res = await applyCoupon(promoCode.trim());
    setPromoMsg(res.message);
    setPromoErr(!res.ok);
    if (res.ok) setPromoCode("");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mb-8">
        {dict.cart.title}
      </h1>

      {cart.length === 0 ? (
        <div className="border border-beige bg-cream/40 py-20 px-6 text-center space-y-5">
          <ShoppingBag className="w-10 h-10 text-beige mx-auto" strokeWidth={1.2} />
          <p className="text-sm text-charcoal/75">{dict.cart.empty}</p>
          <Link
            href="/collections"
            className="inline-block px-7 py-3.5 bg-charcoal text-ivory text-xs tracking-[0.16em] uppercase hover:bg-gold-dark transition-colors"
          >
            {dict.cart.continueShopping}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 divide-y divide-beige border-t border-b border-beige">
            {cart.map((item) => (
              <div key={item.variantId} className="py-6 flex gap-5">
                <Link
                  href={`/products/${item.slug}`}
                  className="relative w-24 sm:w-28 aspect-[3/4] bg-cream border border-beige/60 shrink-0"
                >
                  <Image
                    src={item.imageUrl}
                    alt={locale === "ar" ? item.nameAr : item.nameEn}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-medium text-base text-charcoal hover:text-gold-dark"
                      >
                        {locale === "ar" ? item.nameAr : item.nameEn}
                      </Link>
                      <div className="mt-1.5 flex items-center gap-2 text-xs text-charcoal/70">
                        <span
                          className="w-3 h-3 rounded-full border border-charcoal/20"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        <span>{locale === "ar" ? item.colorNameAr : item.colorNameEn}</span>
                        {item.size && item.size !== "One Size" && <span>· {item.size}</span>}
                        <span className="text-charcoal/45">· {item.sku}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.variantId)}
                      className="text-xs text-charcoal/55 hover:text-charcoal inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{dict.cart.remove}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <div className="inline-flex items-center border border-beige bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                        className="px-3 py-1.5"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-xs tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                        disabled={item.quantity >= item.maxStock}
                        className="px-3 py-1.5 disabled:opacity-40"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-end">
                      <p className="text-sm font-medium text-charcoal tabular-nums">
                        {formatAed(item.unitPriceAed * item.quantity, locale)}
                      </p>
                      <p className="text-[11px] text-charcoal/55 tabular-nums">
                        {formatAed(item.unitPriceAed, locale)} each
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-cream/55 border border-beige p-6 space-y-5 h-fit">
            <h2 className="font-serif text-2xl text-charcoal">{dict.checkout.orderSummary}</h2>

            <div className="text-xs text-charcoal/80 bg-ivory border border-beige/70 p-3">
              {remaining === 0
                ? dict.cart.freeShippingUnlocked
                : `${formatAed(remaining, locale)} ${dict.cart.awayFromFreeShipping}`}
            </div>

            <form onSubmit={handleApply} className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder={dict.cart.couponPlaceholder}
                className="flex-1 bg-white border border-beige px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="px-4 py-2 border border-charcoal text-xs uppercase tracking-wider hover:bg-charcoal hover:text-ivory transition-colors"
              >
                {dict.cart.applyCoupon}
              </button>
            </form>

            {promoMsg && (
              <p className={`text-xs ${promoErr ? "text-red-700" : "text-emerald-800"}`}>
                {promoMsg}
              </p>
            )}

            {appliedCoupon && (
              <div className="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 px-3 py-2 text-emerald-900">
                <span>
                  {appliedCoupon.code} (-{formatAed(discountAed, locale)})
                </span>
                <button type="button" onClick={removeCoupon} className="underline">
                  {dict.cart.removeCoupon}
                </button>
              </div>
            )}

            <div className="space-y-2 text-sm border-t border-beige pt-4">
              <div className="flex justify-between">
                <span className="text-charcoal/75">{dict.cart.subtotal}</span>
                <span className="tabular-nums">{formatAed(cartSubtotal, locale)}</span>
              </div>
              {discountAed > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <span>{dict.cart.discount}</span>
                  <span className="tabular-nums">-{formatAed(discountAed, locale)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-charcoal/70">
                <span>{dict.cart.shipping}</span>
                <span>{remaining === 0 ? dict.cart.free : dict.cart.calculatedAtCheckout}</span>
              </div>
              <div className="flex justify-between font-medium text-base pt-3 border-t border-beige">
                <span>{dict.cart.total}</span>
                <span className="tabular-nums">{formatAed(discountedSubtotal, locale)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full py-3.5 bg-charcoal text-ivory text-center text-xs tracking-[0.18em] uppercase hover:bg-gold-dark transition-colors"
            >
              {dict.cart.proceedToCheckout}
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
