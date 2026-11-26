"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatAed } from "@/lib/uae";
import type { Product, ProductVariant } from "@/types/ecommerce";

export function ProductCard({ product }: { product: Product }) {
  const {
    locale,
    dict,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setQuickViewProduct,
  } = useStore();

  // Deduplicate colour swatches while retaining first matching variant
  const colorVariants = useMemo(() => {
    const seen = new Set<string>();
    const list: ProductVariant[] = [];
    for (const v of product.variants) {
      if (!seen.has(v.colorNameEn)) {
        seen.add(v.colorNameEn);
        list.push(v);
      }
    }
    return list;
  }, [product.variants]);

  const defaultVariant =
    colorVariants.find((v) => v.isAvailable && v.stockQuantity > 0) ||
    product.variants[0];

  const [selectedColor, setSelectedColor] = useState<string>(
    defaultVariant?.colorNameEn || ""
  );

  const activeVariant =
    product.variants.find(
      (v) => v.colorNameEn === selectedColor && v.isAvailable && v.stockQuantity > 0
    ) ||
    product.variants.find((v) => v.colorNameEn === selectedColor) ||
    defaultVariant;

  const displayedImage =
    (activeVariant &&
      product.images.find((img) => img.variantId === activeVariant.id)?.imageUrl) ||
    product.images.find((img) => img.isPrimary)?.imageUrl ||
    product.images[0]?.imageUrl ||
    "/images/products/medina-silk-sand.jpg";

  const hasDiscount =
    product.compareAtPriceAed !== null && product.compareAtPriceAed > product.priceAed;
  const wishlisted = isWishlisted(product.id);
  const inStock = Boolean(activeVariant && activeVariant.isAvailable && activeVariant.stockQuantity > 0);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] bg-cream border border-beige/50 overflow-hidden">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <Image
            src={displayedImage}
            alt={locale === "ar" ? product.nameAr : product.nameEn}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.04]"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 start-3 flex flex-col gap-1.5 pointer-events-none">
          {hasDiscount && (
            <span className="bg-charcoal text-ivory text-[10px] tracking-[0.14em] uppercase px-2.5 py-1">
              {dict.product.saleBadge}
            </span>
          )}
          {!hasDiscount && product.isNewArrival && (
            <span className="bg-ivory/95 text-charcoal border border-beige text-[10px] tracking-[0.14em] uppercase px-2.5 py-1">
              {dict.product.newBadge}
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute top-3 end-3 w-8 h-8 bg-ivory/90 hover:bg-white border border-beige/70 flex items-center justify-center transition-colors"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              wishlisted ? "fill-gold-dark text-gold-dark" : "text-charcoal"
            }`}
          />
        </button>

        {/* Hover Actions */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-100 lg:opacity-0 lg:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="flex-1 bg-ivory/95 hover:bg-white text-charcoal border border-beige py-2 px-2 text-[10px] tracking-[0.14em] uppercase flex items-center justify-center gap-1.5 transition-colors"
          >
            <Eye className="w-3 h-3" />
            <span className="hidden sm:inline">{dict.product.quickView}</span>
          </button>
          <button
            type="button"
            disabled={!inStock || !activeVariant}
            onClick={() => activeVariant && addToCart(product, activeVariant, 1)}
            className="flex-1 bg-charcoal hover:bg-gold-dark text-ivory py-2 px-2 text-[10px] tracking-[0.14em] uppercase flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
          >
            <ShoppingBag className="w-3 h-3" />
            <span>{inStock ? dict.product.addToBag : dict.product.outOfStock}</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-3.5 space-y-1.5">
        <p className="text-[10px] tracking-[0.16em] uppercase text-gold-dark">
          {locale === "ar" ? product.categoryNameAr : product.categoryNameEn}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="block text-sm text-charcoal hover:text-gold-dark transition-colors line-clamp-1 font-medium"
        >
          {locale === "ar" ? product.nameAr : product.nameEn}
        </Link>

        <div className="flex items-center gap-2 text-sm tabular-nums">
          <span className="text-charcoal font-medium">
            {formatAed(product.priceAed, locale)}
          </span>
          {hasDiscount && product.compareAtPriceAed !== null && (
            <span className="text-charcoal/45 line-through text-xs">
              {formatAed(product.compareAtPriceAed, locale)}
            </span>
          )}
        </div>

        {/* Interactive Colour Swatches */}
        {colorVariants.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            {colorVariants.map((variant) => {
              const selected = variant.colorNameEn === selectedColor;
              return (
                <button
                  key={variant.id}
                  type="button"
                  title={locale === "ar" ? variant.colorNameAr : variant.colorNameEn}
                  aria-label={locale === "ar" ? variant.colorNameAr : variant.colorNameEn}
                  onClick={() => setSelectedColor(variant.colorNameEn)}
                  onMouseEnter={() => setSelectedColor(variant.colorNameEn)}
                  className={`w-4 h-4 rounded-full border transition-transform ${
                    selected
                      ? "border-charcoal scale-110 ring-1 ring-charcoal ring-offset-2 ring-offset-ivory"
                      : "border-charcoal/25 hover:scale-105"
                  }`}
                  style={{ backgroundColor: variant.colorHex }}
                />
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
