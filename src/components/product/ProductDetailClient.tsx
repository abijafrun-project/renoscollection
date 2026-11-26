"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Truck,
  ZoomIn,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl, formatAed } from "@/lib/uae";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types/ecommerce";

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const router = useRouter();
  const {
    locale,
    dict,
    settings,
    shippingRules,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const colors = useMemo(() => {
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
  }, [product.variants]);

  const initialVariant =
    product.variants.find((v) => v.isAvailable && v.stockQuantity > 0) ||
    product.variants[0];

  const [selectedColor, setSelectedColor] = useState(initialVariant?.colorNameEn || "");
  const [selectedSize, setSelectedSize] = useState<string | null>(
    initialVariant?.size || null
  );
  const [qty, setQty] = useState(1);
  const [manualImageUrl, setManualImageUrl] = useState<string | null>(null);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [hoverZoom, setHoverZoom] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const variantsForColor = useMemo(
    () => product.variants.filter((v) => v.colorNameEn === selectedColor),
    [product.variants, selectedColor]
  );

  const activeVariant =
    variantsForColor.find((v) => v.size === selectedSize) ||
    variantsForColor[0] ||
    product.variants[0];

  const variantMatchedImage = useMemo(() => {
    if (!activeVariant) return null;
    return (
      product.images.find((img) => img.variantId === activeVariant.id)?.imageUrl ||
      null
    );
  }, [product.images, activeVariant]);

  const mainImageUrl =
    manualImageUrl ||
    variantMatchedImage ||
    product.images.find((i) => i.isPrimary)?.imageUrl ||
    product.images[0]?.imageUrl ||
    "/images/products/medina-silk-sand.jpg";

  const price = activeVariant?.priceOverrideAed ?? product.priceAed;
  const hasDiscount =
    product.compareAtPriceAed !== null && product.compareAtPriceAed > price;
  const isInStock = Boolean(
    activeVariant && activeVariant.isAvailable && activeVariant.stockQuantity > 0
  );
  const wishlisted = isWishlisted(product.id);

  const productUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `${process.env.NEXT_PUBLIC_SITE_URL || ""}/products/${product.slug}`;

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

  function handleSelectColor(colorNameEn: string) {
    setSelectedColor(colorNameEn);
    setManualImageUrl(null);
    const matching = product.variants.filter((v) => v.colorNameEn === colorNameEn);
    const avail = matching.find((v) => v.isAvailable && v.stockQuantity > 0) || matching[0];
    if (avail) setSelectedSize(avail.size);
    setQty(1);
  }

  function handleAddToBag() {
    if (!activeVariant || !isInStock) return;
    addToCart(product, activeVariant, qty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  }

  function handleBuyNow() {
    if (!activeVariant || !isInStock) return;
    addToCart(product, activeVariant, qty);
    router.push("/checkout");
  }

  const dubaiRule = shippingRules.find((r) => r.emirate === "Dubai");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-14">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-charcoal/65 mb-8">
        <Link href="/" className="hover:text-charcoal">
          {locale === "ar" ? "الرئيسية" : "Home"}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        <Link
          href={`/collections?category=${product.categorySlug}`}
          className="hover:text-charcoal"
        >
          {locale === "ar" ? product.categoryNameAr : product.categoryNameEn}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        <span className="text-charcoal truncate">
          {locale === "ar" ? product.nameAr : product.nameEn}
        </span>
      </nav>

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {product.images.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-20 shrink-0">
              {product.images.map((img) => {
                const selected = img.imageUrl === mainImageUrl;
                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setManualImageUrl(img.imageUrl)}
                    className={`relative w-16 sm:w-20 aspect-[3/4] border overflow-hidden shrink-0 ${
                      selected ? "border-charcoal" : "border-beige/70 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.imageUrl}
                      alt={locale === "ar" ? img.altAr : img.altEn}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}

          <div
            className="relative flex-1 aspect-[3/4] bg-cream border border-beige/60 overflow-hidden cursor-zoom-in"
            onMouseEnter={() => setHoverZoom(true)}
            onMouseLeave={() => setHoverZoom(false)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setZoomOrigin({ x, y });
            }}
            onClick={() => setZoomOpen(true)}
          >
            <Image
              src={mainImageUrl}
              alt={locale === "ar" ? product.nameAr : product.nameEn}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-200"
              style={
                hoverZoom
                  ? {
                      transform: "scale(1.65)",
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    }
                  : undefined
              }
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomOpen(true);
              }}
              aria-label="Zoom product image"
              className="absolute bottom-4 end-4 bg-ivory/90 border border-beige p-2.5 text-charcoal hover:bg-white"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-b border-beige pb-5">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold-dark">
              {locale === "ar" ? product.categoryNameAr : product.categoryNameEn} · SKU{" "}
              {activeVariant?.sku || product.sku}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
              {locale === "ar" ? product.nameAr : product.nameEn}
            </h1>

            <div className="flex items-center gap-3 pt-1">
              <span className="text-2xl font-medium text-charcoal tabular-nums">
                {formatAed(price, locale)}
              </span>
              {hasDiscount && product.compareAtPriceAed !== null && (
                <>
                  <span className="text-base line-through text-charcoal/45 tabular-nums">
                    {formatAed(product.compareAtPriceAed, locale)}
                  </span>
                  <span className="text-[11px] bg-charcoal text-ivory px-2 py-0.5 uppercase tracking-wider">
                    -{Math.round(((product.compareAtPriceAed - price) / product.compareAtPriceAed) * 100)}%
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-charcoal/65">
              {settings.vatIncludedInPrices
                ? `${dict.product.vatIncluded} (${settings.vatRatePercent}%)`
                : `${dict.product.vatExcluded} (${settings.vatRatePercent}%)`}
            </p>
          </div>

          <p className="text-sm text-charcoal/85 leading-relaxed">
            {locale === "ar" ? product.shortDescriptionAr : product.shortDescriptionEn}
          </p>

          {/* Colour Selection */}
          <div>
            <p className="text-xs tracking-wider uppercase text-charcoal/70 mb-2.5">
              {dict.product.selectColor}:{" "}
              <span className="text-charcoal font-medium">
                {locale === "ar"
                  ? activeVariant?.colorNameAr
                  : activeVariant?.colorNameEn}
              </span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {colors.map((c) => {
                const selected = c.nameEn === selectedColor;
                return (
                  <button
                    key={c.nameEn}
                    type="button"
                    onClick={() => handleSelectColor(c.nameEn)}
                    aria-label={locale === "ar" ? c.nameAr : c.nameEn}
                    className={`w-8 h-8 rounded-full border transition-transform ${
                      selected
                        ? "border-charcoal scale-110 ring-1 ring-charcoal ring-offset-2 ring-offset-ivory"
                        : "border-charcoal/25 hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Selection */}
          {variantsForColor.some((v) => v.size && v.size !== "One Size") && (
            <div>
              <p className="text-xs tracking-wider uppercase text-charcoal/70 mb-2.5">
                {dict.product.selectSize}
              </p>
              <div className="flex flex-wrap gap-2">
                {variantsForColor.map((v) => {
                  const avail = v.isAvailable && v.stockQuantity > 0;
                  const active = v.id === activeVariant?.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      disabled={!avail}
                      onClick={() => {
                        setSelectedSize(v.size);
                        setQty(1);
                      }}
                      className={`min-w-[52px] px-4 py-2 text-xs border transition-colors ${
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

          {/* Quantity & Stock Status */}
          <div className="flex items-center gap-4">
            <div className="inline-flex items-center border border-beige bg-white">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-charcoal/70 hover:text-charcoal"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-4 text-sm tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() =>
                  setQty((q) => Math.min(activeVariant?.stockQuantity || 1, q + 1))
                }
                disabled={!isInStock || qty >= (activeVariant?.stockQuantity || 1)}
                className="px-3.5 py-2.5 text-charcoal/70 hover:text-charcoal disabled:opacity-40"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <span
              className={`text-xs font-medium ${
                isInStock ? "text-emerald-800" : "text-red-700"
              }`}
            >
              {isInStock
                ? activeVariant.stockQuantity <= activeVariant.lowStockThreshold
                  ? `${dict.product.lowStock} — ${activeVariant.stockQuantity} left`
                  : `${dict.product.inStock} (${activeVariant.stockQuantity})`
                : dict.product.outOfStock}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-1">
            <div className="flex gap-3">
              <button
                type="button"
                disabled={!isInStock}
                onClick={handleAddToBag}
                className="flex-1 py-4 bg-charcoal text-ivory text-xs tracking-[0.18em] uppercase hover:bg-gold-dark transition-colors disabled:opacity-40"
              >
                {!isInStock
                  ? dict.product.outOfStock
                  : addedFeedback
                  ? dict.product.added
                  : dict.product.addToBag}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className="w-13 px-4 border border-beige bg-white hover:border-charcoal flex items-center justify-center transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlisted ? "fill-gold-dark text-gold-dark" : "text-charcoal"
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={!isInStock}
                onClick={handleBuyNow}
                className="py-3.5 border border-charcoal bg-ivory hover:bg-charcoal hover:text-ivory text-xs tracking-[0.16em] uppercase transition-colors disabled:opacity-40"
              >
                {dict.product.buyNow}
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 border border-beige bg-white hover:border-charcoal text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-2 text-charcoal transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-dark" />
                <span>{dict.product.enquireWhatsapp}</span>
              </a>
            </div>
          </div>

          {/* Product Specifications & UAE Policies */}
          <div className="border-t border-beige divide-y divide-beige pt-2 text-sm">
            <details open className="py-4 group">
              <summary className="flex justify-between items-center cursor-pointer text-xs tracking-[0.16em] uppercase font-medium">
                <span>{dict.product.description}</span>
                <span className="text-gold-dark">+</span>
              </summary>
              <p className="mt-3 text-charcoal/80 leading-relaxed">
                {locale === "ar" ? product.descriptionAr : product.descriptionEn}
              </p>
            </details>

            <details className="py-4">
              <summary className="flex justify-between items-center cursor-pointer text-xs tracking-[0.16em] uppercase font-medium">
                <span>{dict.product.fabricDetails}</span>
                <span className="text-gold-dark">+</span>
              </summary>
              <p className="mt-3 text-charcoal/80">
                {locale === "ar" ? product.fabricAr : product.fabricEn}
              </p>
            </details>

            <details className="py-4">
              <summary className="flex justify-between items-center cursor-pointer text-xs tracking-[0.16em] uppercase font-medium">
                <span>{dict.product.careInstructions}</span>
                <span className="text-gold-dark">+</span>
              </summary>
              <p className="mt-3 text-charcoal/80">
                {locale === "ar" ? product.careInstructionsAr : product.careInstructionsEn}
              </p>
            </details>

            <details className="py-4">
              <summary className="flex justify-between items-center cursor-pointer text-xs tracking-[0.16em] uppercase font-medium">
                <span>{dict.product.deliveryInfo}</span>
                <span className="text-gold-dark">+</span>
              </summary>
              <div className="mt-3 text-charcoal/80 space-y-1.5 text-xs">
                <p className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>
                    Complimentary UAE delivery on orders above{" "}
                    {formatAed(settings.freeShippingThresholdAed, locale)}.
                  </span>
                </p>
                {dubaiRule && (
                  <p>
                    Dubai courier ({formatAed(dubaiRule.feeAed, locale)}):{" "}
                    {locale === "ar" ? dubaiRule.estimatedDaysAr : dubaiRule.estimatedDaysEn}
                  </p>
                )}
              </div>
            </details>

            <details className="py-4">
              <summary className="flex justify-between items-center cursor-pointer text-xs tracking-[0.16em] uppercase font-medium">
                <span>{dict.product.returnInfo}</span>
                <span className="text-gold-dark">+</span>
              </summary>
              <div className="mt-3 text-charcoal/80 space-y-1.5 text-xs">
                <p className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>
                    14-day exchanges & returns across the UAE on unworn items with original tags.
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>For hygiene, pins and opened underscarves are final sale unless defective.</span>
                </p>
              </div>
            </details>
          </div>

          {product.isDemo && (
            <p className="text-[11px] text-charcoal/50 italic">{dict.product.demoNote}</p>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-beige">
          <h2 className="font-serif text-3xl text-charcoal mb-8">
            {dict.product.relatedProducts}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Zoom Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/90 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
            className="absolute top-5 end-5 w-10 h-10 bg-ivory text-charcoal flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative w-full max-w-2xl aspect-[3/4] bg-cream">
            <Image
              src={mainImageUrl}
              alt={locale === "ar" ? product.nameAr : product.nameEn}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
