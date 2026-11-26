"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Minus, Plus, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl, formatAed } from "@/lib/uae";

export function QuickViewModal() {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    locale,
    dict,
    settings,
    addToCart,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    const firstAvail =
      product.variants.find((v) => v.isAvailable && v.stockQuantity > 0) ||
      product.variants[0];
    setSelectedColor(firstAvail?.colorNameEn || "");
    setSelectedSize(firstAvail?.size || null);
    setQty(1);
  }, [product]);

  const colors = useMemo(() => {
    if (!product) return [];
    const map = new Map<string, { nameEn: string; nameAr: string; hex: string }>();
    for (const v of product.variants) {
      if (!map.has(v.colorNameEn)) {
        map.set(v.colorNameEn, {
          nameEn: v.colorNameEn,
          nameAr: v.colorNameAr,
          hex: v.colorHex,
        });
      }
    }
    return Array.from(map.values());
  }, [product]);

  const sizesForColor = useMemo(() => {
    if (!product) return [];
    return product.variants.filter((v) => v.colorNameEn === selectedColor);
  }, [product, selectedColor]);

  if (!product) return null;

  const activeVariant =
    sizesForColor.find((v) => v.size === selectedSize) || sizesForColor[0] || product.variants[0];

  const displayImage =
    (activeVariant &&
      product.images.find((i) => i.variantId === activeVariant.id)?.imageUrl) ||
    product.images.find((i) => i.isPrimary)?.imageUrl ||
    product.images[0]?.imageUrl ||
    "/images/products/medina-silk-sand.jpg";

  const isInStock = Boolean(
    activeVariant && activeVariant.isAvailable && activeVariant.stockQuantity > 0
  );
  const price = activeVariant?.priceOverrideAed ?? product.priceAed;
  const productUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/products/${product.slug}`
      : `/products/${product.slug}`;

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappBusinessNumber,
    dict.whatsapp.productTemplate(
      locale === "ar" ? product.nameAr : product.nameEn,
      locale === "ar"
        ? activeVariant?.colorNameAr || ""
        : activeVariant?.colorNameEn || "",
      formatAed(price, locale),
      productUrl
    )
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-charcoal/50 backdrop-blur-[1px]"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative z-10 bg-ivory border border-beige max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[90vh]">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-3 end-3 z-20 w-8 h-8 bg-ivory/90 border border-beige flex items-center justify-center text-charcoal hover:bg-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-[3/4] bg-cream">
          <Image
            src={displayImage}
            alt={locale === "ar" ? product.nameAr : product.nameEn}
            fill
            sizes="(max-width: 768px) 90vw, 380px"
            className="object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div>
              <p className="text-[10px] tracking-[0.18em] uppercase text-gold-dark">
                {locale === "ar" ? product.categoryNameAr : product.categoryNameEn}
              </p>
              <h3 className="font-serif text-2xl text-charcoal mt-1">
                {locale === "ar" ? product.nameAr : product.nameEn}
              </h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-lg font-medium text-charcoal tabular-nums">
                  {formatAed(price, locale)}
                </span>
                {product.compareAtPriceAed && product.compareAtPriceAed > price && (
                  <span className="text-sm line-through text-charcoal/45 tabular-nums">
                    {formatAed(product.compareAtPriceAed, locale)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm text-charcoal/80 leading-relaxed">
              {locale === "ar" ? product.shortDescriptionAr : product.shortDescriptionEn}
            </p>

            {/* Colour Swatches */}
            <div>
              <p className="text-xs tracking-wider uppercase text-charcoal/70 mb-2">
                {dict.product.selectColor}:{" "}
                <span className="text-charcoal font-medium">
                  {locale === "ar"
                    ? activeVariant?.colorNameAr
                    : activeVariant?.colorNameEn}
                </span>
              </p>
              <div className="flex items-center gap-2">
                {colors.map((c) => (
                  <button
                    key={c.nameEn}
                    type="button"
                    onClick={() => {
                      setSelectedColor(c.nameEn);
                      const first = product.variants.find((v) => v.colorNameEn === c.nameEn);
                      setSelectedSize(first?.size || null);
                    }}
                    className={`w-6 h-6 rounded-full border ${
                      selectedColor === c.nameEn
                        ? "border-charcoal ring-1 ring-charcoal ring-offset-2 ring-offset-ivory"
                        : "border-charcoal/25"
                    }`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={locale === "ar" ? c.nameAr : c.nameEn}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            {sizesForColor.some((v) => v.size && v.size !== "One Size") && (
              <div>
                <p className="text-xs tracking-wider uppercase text-charcoal/70 mb-2">
                  {dict.product.selectSize}
                </p>
                <div className="flex flex-wrap gap-2">
                  {sizesForColor.map((v) => {
                    const available = v.isAvailable && v.stockQuantity > 0;
                    const active = v.id === activeVariant?.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        disabled={!available}
                        onClick={() => setSelectedSize(v.size)}
                        className={`px-3 py-1.5 text-xs border transition-colors ${
                          active
                            ? "bg-charcoal text-ivory border-charcoal"
                            : "bg-white text-charcoal border-beige hover:border-charcoal"
                        } disabled:opacity-40 disabled:line-through`}
                      >
                        {v.size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Stock */}
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center border border-beige bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-charcoal/70 hover:text-charcoal"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-xs tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQty((q) => Math.min(activeVariant?.stockQuantity || 1, q + 1))
                  }
                  className="px-3 py-2 text-charcoal/70 hover:text-charcoal"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-xs text-charcoal/70">
                {isInStock
                  ? activeVariant.stockQuantity <= activeVariant.lowStockThreshold
                    ? `${dict.product.lowStock} (${activeVariant.stockQuantity})`
                    : dict.product.inStock
                  : dict.product.outOfStock}
              </span>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              disabled={!isInStock || !activeVariant}
              onClick={() => {
                if (activeVariant) {
                  addToCart(product, activeVariant, qty);
                  setQuickViewProduct(null);
                }
              }}
              className="w-full py-3.5 bg-charcoal text-ivory text-xs tracking-[0.18em] uppercase hover:bg-gold-dark transition-colors disabled:opacity-40"
            >
              {isInStock ? dict.product.addToBag : dict.product.outOfStock}
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 border border-beige bg-white hover:border-charcoal text-[11px] tracking-[0.12em] uppercase flex items-center justify-center gap-1.5 text-charcoal"
              >
                <MessageCircle className="w-3.5 h-3.5 text-gold-dark" />
                <span>WhatsApp</span>
              </a>
              <Link
                href={`/products/${product.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="py-2.5 border border-beige bg-white hover:border-charcoal text-[11px] tracking-[0.12em] uppercase flex items-center justify-center text-charcoal"
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
