"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatAed } from "@/lib/uae";

export function CartDrawer() {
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
    isCartOpen,
    setIsCartOpen,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  const [promoError, setPromoError] = useState(false);

  if (!isCartOpen) return null;

  const discountedSubtotal = Math.max(0, cartSubtotal - discountAed);
  const freeThreshold = settings.freeShippingThresholdAed;
  const remaining = Math.max(0, freeThreshold - discountedSubtotal);
  const progress = freeThreshold > 0 ? Math.min(100, (discountedSubtotal / freeThreshold) * 100) : 100;

  async function handleApplyCoupon(e: React.FormEvent) {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = await applyCoupon(promoInput.trim());
    setPromoMsg(res.message);
    setPromoError(!res.ok);
    if (res.ok) setPromoInput("");
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-[1px]"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-ivory h-full flex flex-col border-s border-beige">
        {/* Header */}
        <div className="px-6 py-5 border-b border-beige flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-gold-dark" />
            <h2 className="font-serif text-xl tracking-wide text-charcoal">{dict.cart.title}</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="p-1.5 text-charcoal/70 hover:text-charcoal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free UAE delivery progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-cream/70 border-b border-beige/70 text-xs">
            <p className="text-charcoal/85 mb-2">
              {remaining === 0
                ? dict.cart.freeShippingUnlocked
                : `${formatAed(remaining, locale)} ${dict.cart.awayFromFreeShipping}`}
            </p>
            <div className="w-full h-1 bg-beige/70 overflow-hidden">
              <div
                className="h-full bg-gold transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-beige mb-4" strokeWidth={1.2} />
              <p className="text-sm text-charcoal/75 mb-6">{dict.cart.empty}</p>
              <Link
                href="/collections"
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-3 bg-charcoal text-ivory text-xs tracking-[0.16em] uppercase hover:bg-charcoal/90 transition-colors"
              >
                {dict.cart.continueShopping}
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.variantId} className="flex gap-4 pb-5 border-b border-beige/60">
                <Link
                  href={`/products/${item.slug}`}
                  onClick={() => setIsCartOpen(false)}
                  className="relative w-20 h-26 shrink-0 bg-cream border border-beige/60 overflow-hidden"
                >
                  <Image
                    src={item.imageUrl}
                    alt={locale === "ar" ? item.nameAr : item.nameEn}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-sm font-medium text-charcoal hover:text-gold-dark line-clamp-2"
                      >
                        {locale === "ar" ? item.nameAr : item.nameEn}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.variantId)}
                        aria-label={dict.cart.remove}
                        className="text-charcoal/45 hover:text-charcoal p-0.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-charcoal/70">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-charcoal/20"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      <span>{locale === "ar" ? item.colorNameAr : item.colorNameEn}</span>
                      {item.size && item.size !== "One Size" && <span>· {item.size}</span>}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-beige bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                        className="px-2 py-1 text-charcoal/70 hover:text-charcoal"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                        disabled={item.quantity >= item.maxStock}
                        className="px-2 py-1 text-charcoal/70 hover:text-charcoal disabled:opacity-40"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <p className="text-sm font-medium text-charcoal tabular-nums">
                      {formatAed(item.unitPriceAed * item.quantity, locale)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer summary */}
        {cart.length > 0 && (
          <div className="border-t border-beige bg-cream/40 px-6 py-5 space-y-4">
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={dict.cart.couponPlaceholder}
                className="flex-1 bg-white border border-beige px-3 py-2 text-xs text-charcoal placeholder:text-charcoal/45"
              />
              <button
                type="submit"
                className="px-4 py-2 border border-charcoal text-xs tracking-wider uppercase text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
              >
                {dict.cart.applyCoupon}
              </button>
            </form>

            {promoMsg && (
              <p className={`text-xs ${promoError ? "text-red-700" : "text-emerald-800"}`}>
                {promoMsg}
              </p>
            )}

            {appliedCoupon && (
              <div className="flex items-center justify-between text-xs text-emerald-900 bg-emerald-50/70 border border-emerald-200 px-3 py-1.5">
                <span>
                  {appliedCoupon.code} (-{formatAed(discountAed, locale)})
                </span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="underline hover:no-underline"
                >
                  {dict.cart.removeCoupon}
                </button>
              </div>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-charcoal/80">
                <span>{dict.cart.subtotal}</span>
                <span className="tabular-nums">{formatAed(cartSubtotal, locale)}</span>
              </div>
              {discountAed > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <span>{dict.cart.discount}</span>
                  <span className="tabular-nums">-{formatAed(discountAed, locale)}</span>
                </div>
              )}
              <div className="flex justify-between text-charcoal/70 text-xs">
                <span>{dict.cart.shipping}</span>
                <span>
                  {remaining === 0 ? dict.cart.free : dict.cart.calculatedAtCheckout}
                </span>
              </div>
              <div className="flex justify-between font-medium text-charcoal pt-2 border-t border-beige">
                <span>{dict.cart.total}</span>
                <span className="tabular-nums">{formatAed(discountedSubtotal, locale)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="py-3 text-center border border-charcoal text-xs tracking-[0.14em] uppercase text-charcoal hover:bg-cream transition-colors"
              >
                {dict.cart.viewBag}
              </Link>
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="py-3 text-center bg-charcoal text-ivory text-xs tracking-[0.14em] uppercase hover:bg-charcoal/90 transition-colors"
              >
                {dict.cart.proceedToCheckout}
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
