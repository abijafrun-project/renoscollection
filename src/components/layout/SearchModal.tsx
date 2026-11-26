"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatAed } from "@/lib/uae";
import type { Product } from "@/types/ecommerce";

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, dict, locale } = useStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isSearchOpen) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(query.trim())}&limit=8`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setResults(data.products || []);
        }
      } catch {
        // Aborted or offline
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, isSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        className="fixed inset-0 bg-charcoal/45 backdrop-blur-[1px]"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative z-10 bg-ivory border-b border-beige w-full">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center gap-3 border-b border-charcoal pb-3">
            <Search className="w-5 h-5 text-gold-dark shrink-0" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.nav.searchPlaceholder}
              className="flex-1 bg-transparent text-base sm:text-lg text-charcoal placeholder:text-charcoal/45 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="p-1 text-charcoal/70 hover:text-charcoal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 max-h-[65vh] overflow-y-auto">
            {loading ? (
              <p className="text-xs uppercase tracking-widest text-charcoal/60 py-6">
                Searching RENOS Atelier...
              </p>
            ) : results.length === 0 ? (
              <p className="text-sm text-charcoal/70 py-6">{dict.catalog.noProducts}</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4">
                {results.map((product) => {
                  const thumb =
                    product.images.find((i) => i.isPrimary)?.imageUrl ||
                    product.images[0]?.imageUrl ||
                    "/images/products/medina-silk-sand.jpg";
                  return (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="group block"
                    >
                      <div className="relative aspect-[3/4] bg-cream border border-beige/60 overflow-hidden mb-2">
                        <Image
                          src={thumb}
                          alt={locale === "ar" ? product.nameAr : product.nameEn}
                          fill
                          sizes="(max-width: 640px) 45vw, 220px"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <p className="text-xs text-charcoal group-hover:text-gold-dark line-clamp-1 font-medium">
                        {locale === "ar" ? product.nameAr : product.nameEn}
                      </p>
                      <p className="text-xs text-charcoal/75 mt-0.5 tabular-nums">
                        {formatAed(product.priceAed, locale)}
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
