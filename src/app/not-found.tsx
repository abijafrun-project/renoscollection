import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | RENOS Dubai",
};

export default function NotFound() {
  return (
    <main className="bg-ivory min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-24">
      <p className="text-gold uppercase tracking-[0.3em] text-xs font-jakarta mb-6">404</p>
      <h1 className="font-cormorant text-charcoal text-4xl md:text-6xl font-light mb-6 leading-tight">
        Page Not Found
      </h1>
      <p className="text-charcoal/60 font-jakarta text-sm max-w-sm mb-10 leading-relaxed">
        The page you are looking for may have been moved, renamed or no longer exists.
      </p>
      <div className="flex gap-4 flex-wrap justify-center">
        <Link
          href="/"
          className="px-8 py-3 bg-charcoal text-ivory font-jakarta text-xs uppercase tracking-widest hover:bg-charcoal/80 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/collections"
          className="px-8 py-3 border border-charcoal text-charcoal font-jakarta text-xs uppercase tracking-widest hover:bg-charcoal hover:text-ivory transition-colors"
        >
          Shop Collection
        </Link>
      </div>

      {/* Decorative gold line */}
      <div className="mt-16 w-16 h-px bg-gold/40" />
    </main>
  );
}
