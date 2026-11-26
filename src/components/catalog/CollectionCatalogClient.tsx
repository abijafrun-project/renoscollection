"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/product/ProductCard";
import type { Category, Collection, Product } from "@/types/ecommerce";

type SortOption = "popularity" | "newest" | "price-asc" | "price-desc";

export function CollectionCatalogClient({
  products,
  categories,
  activeCollection,
  initialCategory = "",
  initialFilter = "",
  initialSort = "popularity",
  initialQuery = "",
}: {
  products: Product[];
  categories: Category[];
  activeCollection?: Collection | null;
  initialCategory?: string;
  initialFilter?: string;
  initialSort?: SortOption;
  initialQuery?: string;
}) {
  const { locale, dict } = useStore();

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedFabric, setSelectedFabric] = useState("");
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onlyNew, setOnlyNew] = useState(initialFilter === "new");
  const [onlySale, setOnlySale] = useState(initialFilter === "sale");
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [query, setQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Extract distinct colour options & fabric families from catalog
  const allColors = useMemo(() => {
    const map = new Map<string, { nameEn: string; nameAr: string; hex: string }>();
    for (const p of products) {
      for (const v of p.variants) {
        if (!map.has(v.colorNameEn)) {
          map.set(v.colorNameEn, {
            nameEn: v.colorNameEn,
            nameAr: v.colorNameAr,
            hex: v.colorHex,
          });
        }
      }
    }
    return Array.from(map.values());
  }, [products]);

  const fabricKeywords = useMemo(
    () => [
      { key: "silk", labelEn: "Medina & Mulberry Silk", labelAr: "حرير المدينة والتوت" },
      { key: "chiffon", labelEn: "Chiffon & Georgette", labelAr: "شيفون وجورجيت" },
      { key: "modal", labelEn: "Bamboo Modal", labelAr: "مودال الخيزران" },
      { key: "cotton", labelEn: "Organic Cotton", labelAr: "قطن عضوي" },
      { key: "linen", labelEn: "Linen & Tencel", labelAr: "كتان وتنسل" },
      { key: "crepe", labelEn: "Silk-Crepe & Nidha", labelAr: "كريب ندى" },
    ],
    []
  );

  // Resolve parent category slugs to include their child categories
  const matchingCategorySlugs = useMemo(() => {
    if (!selectedCategory) return null;
    const cat = categories.find((c) => c.slug === selectedCategory);
    if (!cat) return [selectedCategory];
    const children = categories.filter((c) => c.parentId === cat.id).map((c) => c.slug);
    return [cat.slug, ...children];
  }, [selectedCategory, categories]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (activeCollection && !p.collectionSlugs.includes(activeCollection.slug)) {
        return false;
      }
      if (matchingCategorySlugs && !matchingCategorySlugs.includes(p.categorySlug)) {
        return false;
      }
      if (onlyNew && !p.isNewArrival) return false;
      if (onlySale && !(p.compareAtPriceAed && p.compareAtPriceAed > p.priceAed)) return false;
      if (p.priceAed > maxPrice) return false;
      if (
        selectedColor &&
        !p.variants.some((v) => v.colorNameEn === selectedColor)
      ) {
        return false;
      }
      if (selectedFabric) {
        const hay = `${p.fabricEn} ${p.nameEn} ${p.categorySlug}`.toLowerCase();
        if (!hay.includes(selectedFabric)) return false;
      }
      if (
        inStockOnly &&
        !p.variants.some((v) => v.isAvailable && v.stockQuantity > 0)
      ) {
        return false;
      }
      if (q) {
        const hay =
          `${p.nameEn} ${p.nameAr} ${p.categoryNameEn} ${p.fabricEn} ${p.shortDescriptionEn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === "price-asc") return a.priceAed - b.priceAed;
      if (sortBy === "price-desc") return b.priceAed - a.priceAed;
      return b.popularityScore - a.popularityScore;
    });
  }, [
    products,
    activeCollection,
    matchingCategorySlugs,
    onlyNew,
    onlySale,
    maxPrice,
    selectedColor,
    selectedFabric,
    inStockOnly,
    query,
    sortBy,
  ]);

  function clearFilters() {
    setSelectedCategory("");
    setSelectedColor("");
    setSelectedFabric("");
    setMaxPrice(1000);
    setInStockOnly(false);
    setOnlyNew(false);
    setOnlySale(false);
    setQuery("");
  }

  const filterPanel = (
    <div className="space-y-7 text-sm">
      <div className="flex items-center justify-between border-b border-beige pb-3">
        <span className="text-xs tracking-[0.18em] uppercase font-medium text-charcoal">
          {dict.catalog.filters}
        </span>
        <button
          type="button"
          onClick={clearFilters}
          className="text-xs underline text-charcoal/70 hover:text-charcoal"
        >
          {dict.catalog.clearAll}
        </button>
      </div>

      {/* Quick toggles */}
      <div className="space-y-2">
        <label className="flex items-center gap-2.5 text-xs cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-charcoal"
          />
          <span>{dict.catalog.inStockOnly}</span>
        </label>
        <label className="flex items-center gap-2.5 text-xs cursor-pointer">
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
            className="accent-charcoal"
          />
          <span>{dict.nav.newArrivals}</span>
        </label>
        <label className="flex items-center gap-2.5 text-xs cursor-pointer">
          <input
            type="checkbox"
            checked={onlySale}
            onChange={(e) => setOnlySale(e.target.checked)}
            className="accent-charcoal"
          />
          <span>{dict.nav.sale}</span>
        </label>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-xs tracking-[0.16em] uppercase text-charcoal/75 mb-3">
          {dict.catalog.category}
        </h3>
        <div className="space-y-1.5 max-h-60 overflow-y-auto pe-1">
          <button
            type="button"
            onClick={() => setSelectedCategory("")}
            className={`block w-full text-start text-xs py-1 ${
              selectedCategory === "" ? "text-gold-dark font-medium" : "text-charcoal/80 hover:text-charcoal"
            }`}
          >
            {dict.nav.shopAll}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`block w-full text-start text-xs py-1 ${
                cat.parentId ? "ps-3" : "font-medium pt-2"
              } ${
                selectedCategory === cat.slug
                  ? "text-gold-dark font-medium"
                  : "text-charcoal/80 hover:text-charcoal"
              }`}
            >
              {locale === "ar" ? cat.nameAr : cat.nameEn}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs tracking-[0.16em] uppercase text-charcoal/75">
            {dict.catalog.priceRange}
          </h3>
          <span className="text-xs tabular-nums text-charcoal">
            ≤ AED {maxPrice}
          </span>
        </div>
        <input
          type="range"
          min={50}
          max={1000}
          step={25}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-charcoal"
        />
      </div>

      {/* Colour */}
      <div>
        <h3 className="text-xs tracking-[0.16em] uppercase text-charcoal/75 mb-3">
          {dict.catalog.color}
        </h3>
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => {
            const active = selectedColor === c.nameEn;
            return (
              <button
                key={c.nameEn}
                type="button"
                title={locale === "ar" ? c.nameAr : c.nameEn}
                onClick={() => setSelectedColor(active ? "" : c.nameEn)}
                className={`w-6 h-6 rounded-full border ${
                  active
                    ? "border-charcoal ring-1 ring-charcoal ring-offset-2 ring-offset-ivory"
                    : "border-charcoal/25"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Fabric */}
      <div>
        <h3 className="text-xs tracking-[0.16em] uppercase text-charcoal/75 mb-3">
          {dict.catalog.fabric}
        </h3>
        <div className="space-y-1.5">
          {fabricKeywords.map((f) => {
            const active = selectedFabric === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setSelectedFabric(active ? "" : f.key)}
                className={`block w-full text-start text-xs py-1 ${
                  active ? "text-gold-dark font-medium" : "text-charcoal/80 hover:text-charcoal"
                }`}
              >
                {locale === "ar" ? f.labelAr : f.labelEn}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Top Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-beige mb-8">
        <div className="relative w-full md:max-w-xs">
          <Search className="w-4 h-4 text-charcoal/50 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.nav.searchPlaceholder}
            className="w-full bg-white border border-beige ps-9 pe-3 py-2 text-xs text-charcoal placeholder:text-charcoal/45"
          />
        </div>

        <div className="flex items-center justify-between md:justify-end gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 border border-beige bg-white px-4 py-2 text-xs uppercase tracking-wider"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{dict.catalog.filters}</span>
          </button>

          <span className="text-xs text-charcoal/65 tabular-nums">
            {filteredProducts.length} {dict.catalog.resultsCount}
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label={dict.catalog.sortBy}
            className="bg-white border border-beige px-3 py-2 text-xs text-charcoal"
          >
            <option value="popularity">{dict.catalog.sortPopularity}</option>
            <option value="newest">{dict.catalog.sortNewest}</option>
            <option value="price-asc">{dict.catalog.sortPriceAsc}</option>
            <option value="price-desc">{dict.catalog.sortPriceDesc}</option>
          </select>
        </div>
      </div>

      {/* Main Grid + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <aside className="hidden lg:block lg:col-span-3">{filterPanel}</aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center border border-beige bg-cream/35">
              <p className="text-sm text-charcoal/75 mb-4">{dict.catalog.noProducts}</p>
              <button
                type="button"
                onClick={clearFilters}
                className="px-6 py-2.5 border border-charcoal text-xs tracking-wider uppercase hover:bg-charcoal hover:text-ivory transition-colors"
              >
                {dict.catalog.clearAll}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6">
                {filteredProducts.slice(0, visibleCount).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-12 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 9)}
                    className="px-8 py-3.5 border border-charcoal text-xs tracking-[0.18em] uppercase text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
                  >
                    {dict.catalog.loadMore}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-charcoal/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-[85%] max-w-sm bg-ivory h-full overflow-y-auto p-6">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
