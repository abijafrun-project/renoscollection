"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X, Globe, ChevronDown } from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface NavSubItem {
  slug: string;
  labelEn: string;
  labelAr: string;
}

interface NavGroup {
  key: string;
  labelEn: string;
  labelAr: string;
  href: string;
  items?: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    key: "hijabs",
    labelEn: "HIJABS",
    labelAr: "الحجاب",
    href: "/collections?category=hijabs",
    items: [
      { slug: "chiffon-hijabs", labelEn: "Chiffon Hijabs", labelAr: "حجاب شيفون" },
      { slug: "jersey-hijabs", labelEn: "Jersey Hijabs", labelAr: "حجاب جيرسي" },
      { slug: "cotton-hijabs", labelEn: "Cotton Hijabs", labelAr: "حجاب قطن" },
      { slug: "modal-hijabs", labelEn: "Modal Hijabs", labelAr: "حجاب مودال" },
      { slug: "silk-hijabs", labelEn: "Silk Hijabs", labelAr: "حجاب حرير" },
      { slug: "printed-hijabs", labelEn: "Printed Hijabs", labelAr: "حجاب منقوش" },
    ],
  },
  {
    key: "abayas",
    labelEn: "ABAYAS",
    labelAr: "العبايات",
    href: "/collections?category=abayas",
    items: [
      { slug: "everyday-abayas", labelEn: "Everyday Abayas", labelAr: "عبايات يومية" },
      { slug: "luxury-abayas", labelEn: "Luxury Abayas", labelAr: "عبايات فاخرة" },
      { slug: "occasion-abayas", labelEn: "Occasion Abayas", labelAr: "عبايات مناسبات" },
    ],
  },
  {
    key: "modest-wear",
    labelEn: "MODEST WEAR",
    labelAr: "أزياء محتشمة",
    href: "/collections?category=modest-wear",
    items: [
      { slug: "dresses", labelEn: "Dresses", labelAr: "فساتين محتشمة" },
      { slug: "modest-sets", labelEn: "Modest Sets", labelAr: "أطقم محتشمة" },
      { slug: "prayer-wear", labelEn: "Prayer Wear", labelAr: "أطقم صلاة" },
    ],
  },
  {
    key: "accessories",
    labelEn: "ACCESSORIES",
    labelAr: "الإكسسوارات",
    href: "/collections?category=accessories",
    items: [
      { slug: "underscarves", labelEn: "Underscarves", labelAr: "بندانات تحت الحجاب" },
      { slug: "bonnets", labelEn: "Bonnets", labelAr: "قبعات حجاب" },
      { slug: "hijab-magnets", labelEn: "Hijab Magnets", labelAr: "مغناطيس حجاب" },
      { slug: "pins", labelEn: "Pins", labelAr: "دبابيس" },
      { slug: "scrunchies", labelEn: "Scrunchies", labelAr: "ربطات حريرية" },
    ],
  },
  {
    key: "new-arrivals",
    labelEn: "NEW ARRIVALS",
    labelAr: "وصل حديثاً",
    href: "/collections?filter=new",
  },
  {
    key: "best-sellers",
    labelEn: "BEST SELLERS",
    labelAr: "الأكثر مبيعاً",
    href: "/collections?sort=popularity",
  },
  {
    key: "sale",
    labelEn: "SALE",
    labelAr: "تخفيضات",
    href: "/collections?filter=sale",
  },
];

export function Header() {
  const {
    locale,
    setLocale,
    dict,
    settings,
    cartCount,
    wishlistIds,
    setIsCartOpen,
    setIsSearchOpen,
    user,
  } = useStore();

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("hijabs");

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-beige/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
        {/* Mobile Menu Trigger + Left Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={dict.nav.menu}
            className="lg:hidden p-2 -ms-2 text-charcoal hover:text-gold-dark transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-serif text-2xl lg:text-[28px] tracking-[0.22em] text-charcoal font-medium uppercase">
              {locale === "ar" ? settings.brandNameAr : settings.brandNameEn}
            </span>
            <span className="text-[9px] tracking-[0.28em] uppercase text-gold-dark mt-0.5 hidden sm:block">
              DUBAI · UAE
            </span>
          </Link>
        </div>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Main navigation">
          {NAV_GROUPS.map((group) => {
            const hasSub = Boolean(group.items?.length);
            return (
              <div
                key={group.key}
                className="relative py-6"
                onMouseEnter={() => hasSub && setOpenDropdown(group.key)}
                onMouseLeave={() => hasSub && setOpenDropdown(null)}
              >
                <Link
                  href={group.href}
                  className={`text-[11px] xl:text-xs tracking-[0.16em] uppercase transition-colors flex items-center gap-1 whitespace-nowrap ${
                    group.key === "sale"
                      ? "text-gold-dark font-medium hover:text-charcoal"
                      : "text-charcoal hover:text-gold-dark"
                  }`}
                >
                  <span>{locale === "ar" ? group.labelAr : group.labelEn}</span>
                  {hasSub && <ChevronDown className="w-3 h-3 opacity-60" />}
                </Link>

                {hasSub && openDropdown === group.key && (
                  <div className="absolute top-full start-0 w-56 bg-ivory border border-beige shadow-sm py-3 px-2 z-50">
                    <Link
                      href={group.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-3 py-2 text-[11px] tracking-[0.14em] uppercase text-gold-dark border-b border-beige/60 mb-1 hover:bg-cream transition-colors"
                    >
                      {dict.nav.shopAll} {locale === "ar" ? group.labelAr : group.labelEn}
                    </Link>
                    {group.items!.map((sub) => (
                      <Link
                        key={sub.slug}
                        href={`/collections?category=${sub.slug}`}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3 py-2 text-xs text-charcoal hover:bg-cream hover:text-gold-dark transition-colors"
                      >
                        {locale === "ar" ? sub.labelAr : sub.labelEn}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-1 sm:gap-2.5">
          {/* EN / AR RTL Switcher */}
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            className="inline-flex items-center gap-1 px-2 py-1.5 text-[11px] tracking-wider uppercase border border-beige/80 hover:border-charcoal text-charcoal transition-colors"
            title="Switch Language (English / العربية)"
          >
            <Globe className="w-3.5 h-3.5 text-gold-dark" />
            <span>{locale === "en" ? "العربية" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label={dict.nav.searchLabel}
            className="p-2 text-charcoal hover:text-gold-dark transition-colors"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <Link
            href={user ? (user.role === "admin" ? "/admin" : "/account") : "/auth/login"}
            aria-label={dict.nav.account}
            className="p-2 text-charcoal hover:text-gold-dark transition-colors relative"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {user?.role === "admin" && (
              <span className="absolute top-1.5 end-1.5 w-1.5 h-1.5 rounded-full bg-gold" />
            )}
          </Link>

          <Link
            href="/account?tab=wishlist"
            aria-label={dict.nav.wishlist}
            className="p-2 text-charcoal hover:text-gold-dark transition-colors relative"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {wishlistIds.length > 0 && (
              <span className="absolute top-1 end-0.5 min-w-[16px] h-4 px-1 bg-gold text-white text-[10px] flex items-center justify-center rounded-full">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={dict.nav.bag}
            className="p-2 text-charcoal hover:text-gold-dark transition-colors relative"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute top-1 end-0.5 min-w-[16px] h-4 px-1 bg-charcoal text-ivory text-[10px] flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-[86%] max-w-sm bg-ivory h-full overflow-y-auto p-6 flex flex-col justify-between border-e border-beige z-10">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-beige">
                <span className="font-serif text-xl tracking-[0.2em] uppercase">
                  {locale === "ar" ? settings.brandNameAr : settings.brandNameEn}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 text-charcoal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 divide-y divide-beige/60">
                {NAV_GROUPS.map((group) => {
                  const hasSub = Boolean(group.items?.length);
                  const expanded = mobileExpanded === group.key;
                  return (
                    <div key={group.key} className="py-3">
                      <div className="flex items-center justify-between">
                        <Link
                          href={group.href}
                          onClick={() => setMobileOpen(false)}
                          className="text-xs tracking-[0.16em] uppercase text-charcoal font-medium"
                        >
                          {locale === "ar" ? group.labelAr : group.labelEn}
                        </Link>
                        {hasSub && (
                          <button
                            type="button"
                            onClick={() => setMobileExpanded(expanded ? null : group.key)}
                            className="p-1 text-charcoal/70"
                            aria-label="Toggle category"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                      {hasSub && expanded && (
                        <div className="mt-2 ps-3 space-y-2 border-s border-beige">
                          {group.items!.map((sub) => (
                            <Link
                              key={sub.slug}
                              href={`/collections?category=${sub.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="block text-sm text-charcoal/80 hover:text-charcoal"
                            >
                              {locale === "ar" ? sub.labelAr : sub.labelEn}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-beige space-y-3 text-xs">
              <Link
                href={user ? "/account" : "/auth/login"}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-charcoal uppercase tracking-wider"
              >
                {user ? `${dict.nav.account} (${user.fullName})` : dict.nav.account}
              </Link>
              {user?.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-gold-dark uppercase tracking-wider font-medium"
                >
                  Admin Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
