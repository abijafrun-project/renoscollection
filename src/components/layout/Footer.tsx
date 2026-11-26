"use client";

import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/uae";

export function Footer() {
  const { locale, dict, settings } = useStore();
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappBusinessNumber,
    dict.whatsapp.supportTemplate
  );

  return (
    <footer className="bg-charcoal text-ivory/90 border-t border-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-ivory/15">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <span className="font-serif text-2xl tracking-[0.22em] uppercase text-ivory">
                {locale === "ar" ? settings.brandNameAr : settings.brandNameEn}
              </span>
              <p className="text-[11px] tracking-[0.2em] uppercase text-gold mt-1">
                DUBAI · UNITED ARAB EMIRATES
              </p>
            </div>
            <p className="text-sm text-ivory/70 leading-relaxed max-w-xs">
              {dict.brandTagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-ivory/25 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 border border-ivory/25 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Maison RENOS */}
          <div>
            <h3 className="text-xs tracking-[0.18em] uppercase text-gold mb-4">
              {dict.footer.maisonLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/about" className="hover:text-ivory transition-colors">
                  {dict.footer.about}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ivory transition-colors">
                  {dict.footer.contact}
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-ivory transition-colors">
                  {dict.nav.shopAll}
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-ivory transition-colors">
                  {dict.footer.faqs}
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div>
            <h3 className="text-xs tracking-[0.18em] uppercase text-gold mb-4">
              {dict.footer.careLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/shipping-policy" className="hover:text-ivory transition-colors">
                  {dict.footer.shipping}
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="hover:text-ivory transition-colors">
                  {dict.footer.returns}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-ivory transition-colors">
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-ivory transition-colors">
                  {dict.footer.terms}
                </Link>
              </li>
            </ul>
          </div>

          {/* Payment Methods & Concierge */}
          <div>
            <h3 className="text-xs tracking-[0.18em] uppercase text-gold mb-4">
              {dict.footer.paymentsAccepted}
            </h3>
            <div className="flex flex-wrap gap-2 mb-5">
              {["VISA", "MASTERCARD", "APPLE PAY", "AED", ...(settings.codEnabled ? ["COD UAE"] : [])].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 text-[10px] tracking-[0.14em] border border-ivory/25 text-ivory/80"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
            <p className="text-xs text-ivory/65">{settings.supportEmail}</p>
            <p className="text-xs text-ivory/65 mt-1">
              WhatsApp: +{settings.whatsappBusinessNumber}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
          <p>
            © {new Date().getFullYear()} {dict.footer.copyright}
          </p>
          <p className="tracking-wider uppercase text-[10px]">
            Currency: AED (د.إ) · Dubai, UAE
          </p>
        </div>
      </div>
    </footer>
  );
}
