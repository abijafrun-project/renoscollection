import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About RENOS Dubai | Modest Fashion Atelier",
  description:
    "Discover the story behind RENOS Dubai — a luxury modest fashion atelier dedicated to timeless elegance, premium fabrics and authentic UAE craftsmanship.",
  openGraph: {
    title: "About RENOS Dubai",
    description: "Luxury modest fashion designed for the modern UAE woman.",
    images: ["/images/banners/brand-story-dubai.jpg"],
  },
};

export default function AboutPage() {
  return (
    <main className="bg-ivory min-h-screen">
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
        <Image
          src="/images/banners/brand-story-dubai.jpg"
          alt="RENOS Dubai brand story"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-charcoal/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4 font-jakarta">
            Our Story
          </p>
          <h1 className="font-cormorant text-white text-4xl md:text-6xl font-light leading-tight">
            Modesty Meets<br />Modern Elegance
          </h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="text-gold uppercase tracking-[0.25em] text-xs font-jakarta mb-6">
          Est. 2020 · Dubai, UAE
        </p>
        <h2 className="font-cormorant text-charcoal text-3xl md:text-4xl font-light mb-8 leading-relaxed">
          Crafted for the Women of the UAE
        </h2>
        <div className="space-y-6 text-charcoal/70 font-jakarta text-base leading-relaxed max-w-2xl mx-auto">
          <p>
            RENOS Dubai was born from a simple belief — that modest fashion should never compromise on luxury, quality or personal expression. Founded in the heart of Dubai, we set out to create a curated collection of hijabs, abayas and modest wear that reflects the refined taste of the modern Emirati and Arab woman.
          </p>
          <p>
            Every piece in our collection is thoughtfully selected or designed with premium fabrics — from the softest silk chiffons to the finest modal blends — ensuring that comfort and elegance are always in harmony. Our colour palettes are inspired by the warm tones of the UAE landscape: desert sands, golden sunsets and the quiet luxury of pearl.
          </p>
          <p>
            We believe that how you dress is a reflection of who you are. At RENOS Dubai, we are honoured to be part of your everyday moments, your celebrations, your Ramadan and your Eid — and every occasion in between.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-cormorant text-charcoal text-3xl md:text-4xl font-light text-center mb-14">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Premium Quality",
                icon: "✦",
                body: "We source only the finest fabrics and work with skilled artisans to ensure each piece meets the highest standard of quality and finish.",
              },
              {
                title: "Authentic Modest Fashion",
                icon: "✦",
                body: "Every design is rooted in modest fashion principles without sacrificing contemporary style — clothing you can feel beautiful and confident in.",
              },
              {
                title: "UAE Heritage",
                icon: "✦",
                body: "We are proud to be a UAE-based brand that understands the lifestyle, culture and values of our community. Locally inspired, globally refined.",
              },
            ].map((v) => (
              <div key={v.title} className="text-center px-4">
                <span className="text-gold text-2xl mb-5 block">{v.icon}</span>
                <h3 className="font-cormorant text-charcoal text-xl mb-4">{v.title}</h3>
                <p className="text-charcoal/65 font-jakarta text-sm leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="font-cormorant text-charcoal text-3xl md:text-4xl font-light mb-6">
          Ready to Discover Your Style?
        </h2>
        <p className="text-charcoal/60 font-jakarta text-sm mb-10 max-w-md mx-auto">
          Explore our latest collections of hijabs, abayas and modest fashion — delivered across all seven emirates.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/collections"
            className="px-8 py-3 bg-charcoal text-ivory font-jakarta text-xs uppercase tracking-widest hover:bg-charcoal/80 transition-colors"
          >
            Shop Collection
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 border border-charcoal text-charcoal font-jakarta text-xs uppercase tracking-widest hover:bg-charcoal hover:text-ivory transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
