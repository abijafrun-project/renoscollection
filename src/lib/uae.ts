import type { Emirate, Locale, ShippingRule, StoreSettings } from "@/types/ecommerce";

export const UAE_EMIRATES: { value: Emirate; labelEn: string; labelAr: string }[] = [
  { value: "Dubai", labelEn: "Dubai", labelAr: "دبي" },
  { value: "Abu Dhabi", labelEn: "Abu Dhabi", labelAr: "أبوظبي" },
  { value: "Sharjah", labelEn: "Sharjah", labelAr: "الشارقة" },
  { value: "Ajman", labelEn: "Ajman", labelAr: "عجمان" },
  { value: "Ras Al Khaimah", labelEn: "Ras Al Khaimah", labelAr: "رأس الخيمة" },
  { value: "Fujairah", labelEn: "Fujairah", labelAr: "الفجيرة" },
  { value: "Umm Al Quwain", labelEn: "Umm Al Quwain", labelAr: "أم القيوين" },
];

/**
 * Formats an amount in UAE Dirhams (AED).
 */
export function formatAed(amount: number, locale: Locale = "en"): string {
  const rounded = Number(amount || 0).toFixed(2).replace(/\.00$/, "");
  if (locale === "ar") {
    return `${rounded} د.إ`;
  }
  return `AED ${rounded}`;
}

/**
 * Normalizes and validates UAE mobile numbers.
 * Accepts: +971 5x xxx xxxx, 009715xxxxxxxx, 9715xxxxxxxx, or 05xxxxxxxx
 */
export function normalizeUaePhone(raw: string): { valid: boolean; formatted: string } {
  const digits = raw.replace(/[^\d+]/g, "");
  let local = "";

  if (digits.startsWith("+971")) {
    local = digits.slice(4);
  } else if (digits.startsWith("00971")) {
    local = digits.slice(5);
  } else if (digits.startsWith("971")) {
    local = digits.slice(3);
  } else if (digits.startsWith("0")) {
    local = digits.slice(1);
  } else {
    local = digits;
  }

  // UAE mobile prefixes are 50, 52, 54, 55, 56, 58 followed by 7 digits (9 digits total after 0)
  const valid = /^5[024568]\d{7}$/.test(local);
  return {
    valid,
    formatted: valid ? `+971 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}` : raw.trim(),
  };
}

export interface OrderPricingBreakdown {
  subtotalAed: number;
  discountAed: number;
  shippingFeeAed: number;
  codFeeAed: number;
  vatRatePercent: number;
  vatAed: number;
  totalAed: number;
  qualifiesForFreeShipping: boolean;
  amountToFreeShipping: number;
}

export function calculateOrderTotals(params: {
  subtotalAed: number;
  discountAed: number;
  emirate: Emirate;
  paymentMethod: "card" | "cod";
  shippingRules: ShippingRule[];
  settings: StoreSettings;
}): OrderPricingBreakdown {
  const subtotalAed = Math.max(0, Number(params.subtotalAed.toFixed(2)));
  const discountAed = Math.min(subtotalAed, Math.max(0, Number(params.discountAed.toFixed(2))));
  const discountedSubtotal = Math.max(0, subtotalAed - discountAed);

  const qualifiesForFreeShipping =
    discountedSubtotal > 0 && discountedSubtotal >= params.settings.freeShippingThresholdAed;
  const amountToFreeShipping = Math.max(
    0,
    Number((params.settings.freeShippingThresholdAed - discountedSubtotal).toFixed(2))
  );

  const rule = params.shippingRules.find((r) => r.emirate === params.emirate && r.isActive);
  const baseShipping = rule ? rule.feeAed : 25;
  const shippingFeeAed =
    discountedSubtotal === 0 || qualifiesForFreeShipping ? 0 : Number(baseShipping.toFixed(2));

  const codFeeAed =
    params.paymentMethod === "cod" && params.settings.codEnabled
      ? Number(params.settings.codFeeAed.toFixed(2))
      : 0;

  const vatRatePercent = params.settings.vatRatePercent;
  const taxableBase = discountedSubtotal + shippingFeeAed + codFeeAed;

  let vatAed = 0;
  let totalAed = taxableBase;

  if (params.settings.vatIncludedInPrices) {
    // Standard UAE retail pricing: 5% VAT is included in display prices
    vatAed = Number((taxableBase - taxableBase / (1 + vatRatePercent / 100)).toFixed(2));
    totalAed = Number(taxableBase.toFixed(2));
  } else {
    vatAed = Number(((taxableBase * vatRatePercent) / 100).toFixed(2));
    totalAed = Number((taxableBase + vatAed).toFixed(2));
  }

  return {
    subtotalAed,
    discountAed,
    shippingFeeAed,
    codFeeAed,
    vatRatePercent,
    vatAed,
    totalAed,
    qualifiesForFreeShipping,
    amountToFreeShipping,
  };
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleaned = phoneNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
