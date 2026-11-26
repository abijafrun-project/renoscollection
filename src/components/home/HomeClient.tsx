"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Lock,
  MessageCircle,
  RefreshCw,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/product/ProductCard";
import type { Collection, Product } from "@/types/ecommerce";

const CATEGORY_TILES = [
  {
    slug: "hijabs",
    titleEn: "Everyday Hijabs",
    titleAr: "الحجاب اليومي",
    subEn: "Chiffon, Modal & Jersey",
    subAr: "شيفون ومودال وجيرسي",
    image: "/images/categories/cat-everyday-hijabs.jpg",
  },
  {
    slug: "silk-hijabs",
    titleEn: "Premium Silk",
    titleAr: "حرير فاخر",
    subEn: "Medina Silk & Mulberry Twill",
    subAr: "حرير المدينة والتويل الفاخر",
    image: "/images/categories/cat-premium-silk.jpg",
  },
  {
    slug: "abayas",
    titleEn: "Luxury Abayas",
    titleAr: "عبايات فاخرة",
    subEn: "Tailored Crepe & Linen",
    subAr: "كريب وكتان بتفصيل راقٍ",
    image: "/images/categories/cat-luxury-abayas.jpg",
  },
  {
    slug: "modest-wear",
    titleEn: "Modest Essentials",
    titleAr: "أساسيات محتشمة",
    subEn: "Dresses, Sets & Prayer Wear",
    subAr: "فساتين وأطقم وأطقم صلاة",
    image: "/images/categories/cat-modest-essentials.jpg",
  },
  {
    slug: "accessories",
    titleEn: "Accessories",
    titleAr: "الإكسسوارات",
    subEn: "Magnets, Underscarves & Silk",
    subAr: "مغناطيس وبندانات وحرير",
    image: "/images/categories/cat-accessories.jpg",
  },
];

export function HomeClient({
  bestSellers,
  newArrivals,
  collections,
}: {
  bestSellers: Product[];
  newArrivals: Product[];
  collections: Collection[];
}) {
  const { locale, dict, settings } = useStore();
  const railRef = useRef<HTMLDivElement | null>(null);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribedMsg, setSubscribedMsg] = useState<string | null>(null);
  const [subscribeErr, setSubscribeErr] = useState<string | null>(null);

  const hero = settings.banners.hero;
  const promo = settings.banners.promo;

  function scrollRail(direction: "prev" | "next") {
    if (!railRef.current) return;
    const distance = 360 * (direction === "next" ? 1 : -1) * (locale === "ar" ? -1 : 1);
    railRef.current.scrollBy({ left: distance, behavior: "smooth" });
  }

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setSubscribeErr(null);
    setSubscribedMsg(null);
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, language: locale }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubscribeErr(data.error || "Please enter a valid email address.");
      } else {
        setSubscribedMsg(dict.sections.newsletterSuccess);
        setEmail("");
      }
    } catch {
      setSubscribeErr("Unable to subscribe right now.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      {/* D. HERO BANNER */}
      <section className="relative w-full h-[76vh] min-h-[520px] max-h-[820px] overflow-hidden bg-cream">
        <Image
          src={hero.imageUrl || "/images/hero/hero-dubai-editorial.jpg"}
          alt={locale === "ar" ? hero.headlineAr : hero.headlineEn}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-[65%_center]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              locale === "ar"
                ? "linear-gradient(270deg, rgba(248,245,239,0.92) 0%, rgba(248,245,239,0.68) 42%, rgba(248,245,239,0.08) 100%)"
                : "linear-gradient(90deg, rgba(248,245,239,0.92) 0%, rgba(248,245,239,0.68) 42%, rgba(248,245,239,0.08) 100%)",
          }}
        />

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-xl space-y-5 py-10">
            <p className="text-[11px] tracking-[0.24em] uppercase text-gold-dark font-medium">
              {dict.hero.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] leading-[1.06] text-charcoal font-normal">
              {locale === "ar" ? hero.headlineAr : hero.headlineEn}
            </h1>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed max-w-md">
              {locale === "ar" ? hero.subheadingAr : hero.subheadingEn}
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/collections?filter=new"
                className="px-7 py-3.5 bg-charcoal text-ivory text-xs tracking-[0.18em] uppercase hover:bg-gold-dark transition-colors duration-300"
              >
                {dict.hero.shopNewArrivals}
              </Link>
              <Link
                href="/collections"
                className="px-7 py-3.5 bg-ivory/90 border border-charcoal text-charcoal text-xs tracking-[0.18em] uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-300"
              >
                {dict.hero.exploreCollection}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* E. SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">
              {dict.sections.shopByCategory}
            </h2>
            <p className="text-sm text-charcoal/70 mt-2 max-w-xl">
              {dict.sections.shopByCategorySub}
            </p>
          </div>
          <Link
            href="/collections"
            className="text-xs tracking-[0.16em] uppercase text-charcoal border-b border-charcoal pb-1 hover:text-gold-dark hover:border-gold-dark transition-colors self-start sm:self-auto"
          >
            {dict.sections.viewAll}
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
          {CATEGORY_TILES.map((tile) => (
            <Link
              key={tile.slug}
              href={`/collections?category=${tile.slug}`}
              className="group relative aspect-[3/4] overflow-hidden bg-cream border border-beige/60"
            >
              <Image
                src={tile.image}
                alt={locale === "ar" ? tile.titleAr : tile.titleEn}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/15 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 text-ivory">
                <h3 className="font-serif text-xl sm:text-2xl leading-tight">
                  {locale === "ar" ? tile.titleAr : tile.titleEn}
                </h3>
                <p className="text-[11px] text-ivory/80 mt-1">
                  {locale === "ar" ? tile.subAr : tile.subEn}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* F. BEST SELLERS */}
      <section className="bg-cream/45 border-y border-beige/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">
                {dict.sections.bestSellers}
              </h2>
              <p className="text-sm text-charcoal/70 mt-2">
                {dict.sections.bestSellersSub}
              </p>
            </div>
            <Link
              href="/collections?sort=popularity"
              className="text-xs tracking-[0.16em] uppercase text-charcoal border-b border-charcoal pb-1 hover:text-gold-dark hover:border-gold-dark transition-colors self-start sm:self-auto"
            >
              {dict.sections.viewAll}
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6">
            {bestSellers.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* G. NEW ARRIVALS (Horizontal Product Collection) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">
              {dict.sections.newArrivals}
            </h2>
            <p className="text-sm text-charcoal/70 mt-2">
              {dict.sections.newArrivalsSub}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRail("prev")}
              aria-label="Scroll previous"
              className="w-10 h-10 border border-beige hover:border-charcoal bg-ivory flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("next")}
              aria-label="Scroll next"
              className="w-10 h-10 border border-beige hover:border-charcoal bg-ivory flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="w-[68%] sm:w-[44%] md:w-[31%] lg:w-[24%] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* H. PROMOTIONAL CAMPAIGN BANNER */}
      <section className="relative w-full min-h-[440px] lg:min-h-[540px] overflow-hidden bg-charcoal">
        <Image
          src={promo.imageUrl || "/images/banners/promo-elevated.jpg"}
          alt={locale === "ar" ? promo.headlineAr : promo.headlineEn}
          fill
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-charcoal/45" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[440px] lg:min-h-[540px] flex items-center justify-center text-center">
          <div className="max-w-2xl space-y-5 text-ivory">
            <p className="text-[11px] tracking-[0.24em] uppercase text-gold">
              RENOS DUBAI CAPSULE
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight font-normal">
              {locale === "ar" ? promo.headlineAr : promo.headlineEn}
            </h2>
            <p className="text-sm sm:text-base text-ivory/85 max-w-lg mx-auto leading-relaxed">
              {locale === "ar" ? promo.subheadingAr : promo.subheadingEn}
            </p>
            <div className="pt-2">
              <Link
                href="/collections?collection=luxury-edit"
                className="inline-block px-8 py-3.5 bg-ivory text-charcoal text-xs tracking-[0.18em] uppercase hover:bg-gold hover:text-white transition-colors"
              >
                {dict.hero.exploreCollection}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* I. SHOP BY COLLECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="mb-10">
          <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">
            {dict.sections.shopByCollection}
          </h2>
          <p className="text-sm text-charcoal/70 mt-2 max-w-2xl">
            {dict.sections.shopByCollectionSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections
            .filter((c) => c.showOnHomepage)
            .map((col, idx) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className={`group relative overflow-hidden border border-beige/70 bg-cream ${
                  idx === 0 ? "md:col-span-2 lg:col-span-2 aspect-[16/10] lg:aspect-[16/9]" : "aspect-[4/5] lg:aspect-[16/11]"
                }`}
              >
                <Image
                  src={col.heroImageUrl}
                  alt={locale === "ar" ? col.nameAr : col.nameEn}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent" />
                <div className="absolute inset-x-6 bottom-6 text-ivory space-y-1">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-gold">
                    {locale === "ar" ? col.subtitleAr : col.subtitleEn}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl">
                    {locale === "ar" ? col.nameAr : col.nameEn}
                  </h3>
                  <p className="text-xs text-ivory/80 line-clamp-2 max-w-md pt-0.5">
                    {locale === "ar" ? col.descriptionAr : col.descriptionEn}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* J. BRAND STORY */}
      <section className="bg-cream/55 border-y border-beige/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative aspect-[4/5] bg-cream border border-beige/70 overflow-hidden">
            <Image
              src="/images/banners/brand-story-dubai.jpg"
              alt={dict.sections.brandStoryHeadline}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] tracking-[0.24em] uppercase text-gold-dark">
              {dict.sections.brandStoryEyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-tight">
              {dict.sections.brandStoryHeadline}
            </h2>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
              {dict.sections.brandStoryBody}
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-block px-7 py-3.5 border border-charcoal text-xs tracking-[0.18em] uppercase text-charcoal hover:bg-charcoal hover:text-ivory transition-colors"
              >
                {dict.sections.brandStoryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* K. TRUST SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-beige/70">
        <h2 className="sr-only">{dict.sections.trustTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-2.5">
            <Lock className="w-5 h-5 text-gold-dark" strokeWidth={1.5} />
            <h3 className="font-serif text-xl text-charcoal">{dict.trust.secureTitle}</h3>
            <p className="text-xs text-charcoal/70 leading-relaxed">
              {dict.trust.secureDesc}
            </p>
          </div>
          <div className="space-y-2.5">
            <Truck className="w-5 h-5 text-gold-dark" strokeWidth={1.5} />
            <h3 className="font-serif text-xl text-charcoal">{dict.trust.deliveryTitle}</h3>
            <p className="text-xs text-charcoal/70 leading-relaxed">
              {dict.trust.deliveryDesc}
            </p>
          </div>
          <div className="space-y-2.5">
            <RefreshCw className="w-5 h-5 text-gold-dark" strokeWidth={1.5} />
            <h3 className="font-serif text-xl text-charcoal">{dict.trust.returnsTitle}</h3>
            <p className="text-xs text-charcoal/70 leading-relaxed">
              {dict.trust.returnsDesc}
            </p>
          </div>
          <div className="space-y-2.5">
            <MessageCircle className="w-5 h-5 text-gold-dark" strokeWidth={1.5} />
            <h3 className="font-serif text-xl text-charcoal">{dict.trust.supportTitle}</h3>
            <p className="text-xs text-charcoal/70 leading-relaxed">
              {dict.trust.supportDesc}
            </p>
          </div>
        </div>
      </section>

      {/* L. NEWSLETTER SUBSCRIPTION */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-24 text-center space-y-5">
        <p className="text-[11px] tracking-[0.22em] uppercase text-gold-dark">
          MAISON RENOS JOURNAL
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
          {dict.sections.newsletterHeadline}
        </h2>
        <p className="text-sm text-charcoal/75 max-w-md mx-auto">
          {dict.sections.newsletterSub}
        </p>

        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={dict.sections.newsletterPlaceholder}
            className="flex-1 bg-white border border-beige px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45"
          />
          <button
            type="submit"
            disabled={submitting}
            className="px-7 py-3 bg-charcoal text-ivory text-xs tracking-[0.18em] uppercase hover:bg-gold-dark transition-colors disabled:opacity-60"
          >
            {dict.sections.newsletterCta}
          </button>
        </form>

        {subscribedMsg && <p className="text-xs text-emerald-800">{subscribedMsg}</p>}
        {subscribeErr && <p className="text-xs text-red-700">{subscribeErr}</p>}
      </section>
    </div>
  );
}
