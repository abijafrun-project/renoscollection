"use client";

import { MessageCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/uae";

export function WhatsAppFloat() {
  const { settings, dict } = useStore();
  const href = buildWhatsAppUrl(
    settings.whatsappBusinessNumber,
    dict.whatsapp.supportTemplate
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.whatsapp.floatingLabel}
      className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 bg-charcoal text-ivory border border-gold/50 px-4 py-3 shadow-md hover:bg-gold-dark hover:text-white transition-colors duration-300 no-print"
    >
      <MessageCircle className="w-4 h-4 text-gold shrink-0" />
      <span className="text-[11px] tracking-[0.14em] uppercase hidden sm:inline">
        {dict.whatsapp.floatingLabel}
      </span>
    </a>
  );
}
