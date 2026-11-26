"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function AnnouncementBar() {
  const { settings, locale } = useStore();
  const items = settings.announcements;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (!items || items.length === 0) return null;
  const current = items[index % items.length];

  return (
    <div className="bg-charcoal text-ivory text-[11px] sm:text-xs tracking-[0.14em] uppercase border-b border-charcoal/80">
      <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setIndex((prev) => (prev - 1 + items.length) % items.length)}
          aria-label="Previous announcement"
          className="text-ivory/70 hover:text-ivory transition-colors p-1 hidden sm:inline-flex"
        >
          <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
        </button>

        <p className="text-center flex-1 truncate font-normal">
          {locale === "ar" ? current.ar : current.en}
        </p>

        <button
          type="button"
          onClick={() => setIndex((prev) => (prev + 1) % items.length)}
          aria-label="Next announcement"
          className="text-ivory/70 hover:text-ivory transition-colors p-1 hidden sm:inline-flex"
        >
          <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
