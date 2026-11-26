export type Locale = "en" | "ar";

export type Emirate =
  | "Dubai"
  | "Abu Dhabi"
  | "Sharjah"
  | "Ajman"
  | "Ras Al Khaimah"
  | "Fujairah"
  | "Umm Al Quwain";

export interface Category {
  id: string;
  parentId: string | null;
  slug: string;
  nameEn: string;
  nameAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
  imageUrl?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface Collection {
  id: string;
  slug: string;
  nameEn: string;
  nameAr: string;
  subtitleEn: string;
  subtitleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  heroImageUrl: string;
  showOnHomepage: boolean;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  colorNameEn: string;
  colorNameAr: string;
  colorHex: string;
  size: string | null;
  priceOverrideAed: number | null;
  isAvailable: boolean;
  stockQuantity: number;
  lowStockThreshold: number;
}

export interface ProductImage {
  id: string;
  productId: string;
  variantId: string | null;
  imageUrl: string;
  altEn: string;
  altAr: string;
  sortOrder: number;
  isPrimary: boolean;
}

export interface Product {
  id: string;
  categoryId: string;
  categorySlug: string;
  categoryNameEn: string;
  categoryNameAr: string;
  collectionSlugs: string[];
  slug: string;
  sku: string;
  nameEn: string;
  nameAr: string;
  shortDescriptionEn: string;
  shortDescriptionAr: string;
  descriptionEn: string;
  descriptionAr: string;
  fabricEn: string;
  fabricAr: string;
  careInstructionsEn: string;
  careInstructionsAr: string;
  priceAed: number;
  compareAtPriceAed: number | null;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isActive: boolean;
  isDemo?: boolean;
  popularityScore: number;
  createdAt: string;
  variants: ProductVariant[];
  images: ProductImage[];
}

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  slug: string;
  nameEn: string;
  nameAr: string;
  colorNameEn: string;
  colorNameAr: string;
  colorHex: string;
  size: string | null;
  sku: string;
  unitPriceAed: number;
  compareAtPriceAed: number | null;
  imageUrl: string;
  quantity: number;
  maxStock: number;
}

export interface ShippingRule {
  emirate: Emirate;
  emirateAr: string;
  feeAed: number;
  estimatedDaysEn: string;
  estimatedDaysAr: string;
  isActive: boolean;
}

export interface AnnouncementItem {
  id: string;
  en: string;
  ar: string;
}

export interface BannerSettings {
  hero: {
    headlineEn: string;
    headlineAr: string;
    subheadingEn: string;
    subheadingAr: string;
    imageUrl: string;
  };
  promo: {
    headlineEn: string;
    headlineAr: string;
    subheadingEn: string;
    subheadingAr: string;
    imageUrl: string;
  };
}

export interface StoreSettings {
  brandNameEn: string;
  brandNameAr: string;
  freeShippingThresholdAed: number;
  vatRatePercent: number;
  vatIncludedInPrices: boolean;
  codEnabled: boolean;
  codFeeAed: number;
  whatsappBusinessNumber: string;
  supportEmail: string;
  announcements: AnnouncementItem[];
  banners: BannerSettings;
}

export interface Coupon {
  id: string;
  code: string;
  descriptionEn: string;
  descriptionAr: string;
  discountType: "percentage" | "fixed_aed";
  discountValue: number;
  minOrderAed: number;
  maxUses: number | null;
  timesUsed: number;
  expiresAt: string | null;
  isActive: boolean;
}

export interface SavedAddress {
  id: string;
  userId: string;
  label: string;
  recipientName: string;
  phone: string;
  emirate: Emirate;
  area: string;
  buildingName: string;
  apartmentOrVilla: string;
  deliveryInstructions?: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  role: "customer" | "admin";
  preferredLanguage: Locale;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  productNameEn: string;
  productNameAr: string;
  variantLabel: string;
  sku: string;
  unitPriceAed: number;
  quantity: number;
  lineTotalAed: number;
  imageUrl?: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type DeliveryStatus =
  | "awaiting_dispatch"
  | "packed"
  | "out_for_delivery"
  | "delivered"
  | "returned";

export interface Order {
  id: string;
  orderNumber: string;
  userId: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  emirate: Emirate;
  area: string;
  buildingName: string;
  apartmentOrVilla: string;
  deliveryInstructions?: string;
  paymentMethod: "card" | "cod";
  paymentStatus: "pending" | "paid" | "failed" | "refunded" | "cod_pending";
  paymentProvider: string | null;
  paymentReference: string | null;
  orderStatus: OrderStatus;
  deliveryStatus: DeliveryStatus;
  couponCode: string | null;
  subtotalAed: number;
  discountAed: number;
  shippingFeeAed: number;
  vatRate: number;
  vatAed: number;
  totalAed: number;
  createdAt: string;
  items: OrderItem[];
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  language: Locale;
  isActive: boolean;
  subscribedAt: string;
}
