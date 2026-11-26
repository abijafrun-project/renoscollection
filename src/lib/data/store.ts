import { promises as fs } from "fs";
import os from "os";
import path from "path";
import crypto from "crypto";
import type {
  Category,
  Collection,
  Coupon,
  Emirate,
  Locale,
  NewsletterSubscriber,
  Order,
  OrderStatus,
  DeliveryStatus,
  Product,
  SavedAddress,
  ShippingRule,
  StoreSettings,
  UserProfile,
} from "@/types/ecommerce";
import {
  INITIAL_CATEGORIES,
  INITIAL_COLLECTIONS,
  INITIAL_COUPONS,
  INITIAL_PRODUCTS,
  INITIAL_SHIPPING_RULES,
  INITIAL_STORE_SETTINGS,
} from "@/lib/data/seed-catalog";
import { createSupabaseServiceClient, isSupabaseAdminConfigured } from "@/lib/supabase/server";

export interface LocalUserRecord extends UserProfile {
  passwordHash: string;
}

export interface StoreDatabase {
  settings: StoreSettings;
  shippingRules: ShippingRule[];
  categories: Category[];
  collections: Collection[];
  products: Product[];
  coupons: Coupon[];
  orders: Order[];
  users: LocalUserRecord[];
  addresses: SavedAddress[];
  wishlists: Record<string, string[]>;
  newsletterSubscribers: NewsletterSubscriber[];
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "renos-data")
  : path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "store.json");
let memoryDbFallback: StoreDatabase | null = null;

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(key, "hex"), Buffer.from(derived, "hex"));
}

function buildDefaultDatabase(): StoreDatabase {
  const adminEmail = process.env.ADMIN_BOOTSTRAP_EMAIL || "admin@renosdubai.ae";
  return {
    settings: INITIAL_STORE_SETTINGS,
    shippingRules: INITIAL_SHIPPING_RULES,
    categories: INITIAL_CATEGORIES,
    collections: INITIAL_COLLECTIONS,
    products: INITIAL_PRODUCTS,
    coupons: INITIAL_COUPONS,
    orders: [],
    users: [
      {
        id: "usr-admin-1",
        email: adminEmail,
        fullName: "RENOS Atelier Director",
        phone: "+971 50 000 0000",
        role: "admin",
        preferredLanguage: "en",
        createdAt: "2026-11-01T08:00:00Z",
        passwordHash: hashPassword("RenosAdmin2026!"),
      },
      {
        id: "usr-customer-1",
        email: "amira@example.ae",
        fullName: "Amira Al Mansoori",
        phone: "+971 50 482 1920",
        role: "customer",
        preferredLanguage: "en",
        createdAt: "2026-11-10T09:00:00Z",
        passwordHash: hashPassword("RenosGuest2026!"),
      },
    ],
    addresses: [
      {
        id: "addr-1",
        userId: "usr-customer-1",
        label: "Home",
        recipientName: "Amira Al Mansoori",
        phone: "+971 50 482 1920",
        emirate: "Dubai",
        area: "Jumeirah 2",
        buildingName: "Al Wasl Residences",
        apartmentOrVilla: "Villa 14",
        deliveryInstructions: "Call upon arrival at gate",
        isDefault: true,
      },
    ],
    wishlists: {},
    newsletterSubscribers: [],
  };
}

let writeQueue: Promise<void> = Promise.resolve();

async function ensureLocalDb(): Promise<StoreDatabase> {
  if (memoryDbFallback) return memoryDbFallback;
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as StoreDatabase;
    memoryDbFallback = parsed;
    return parsed;
  } catch {
    const fresh = buildDefaultDatabase();
    memoryDbFallback = fresh;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(fresh, null, 2), "utf8");
    } catch {
      // Read-only filesystem fallback: keep in-memory database
    }
    return fresh;
  }
}

async function saveLocalDb(db: StoreDatabase): Promise<void> {
  memoryDbFallback = db;
  writeQueue = writeQueue.then(async () => {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf8");
    } catch {
      // Read-only filesystem fallback: state remains in memoryDbFallback
    }
  });
  await writeQueue;
}

/**
 * Primary Store Repository.
 * Uses Supabase PostgreSQL when service credentials are configured,
 * and seamlessly persists to `.data/store.json` during local development.
 */
export async function readStore(): Promise<StoreDatabase> {
  const db = await ensureLocalDb();

  if (isSupabaseAdminConfigured()) {
    const supabase = createSupabaseServiceClient();
    if (supabase) {
      try {
        const [{ data: settingsRow }, { data: shipRows }] = await Promise.all([
          supabase.from("store_settings").select("*").eq("id", 1).maybeSingle(),
          supabase.from("shipping_settings").select("*"),
        ]);

        if (settingsRow) {
          db.settings = {
            brandNameEn: settingsRow.brand_name_en,
            brandNameAr: settingsRow.brand_name_ar,
            freeShippingThresholdAed: Number(settingsRow.free_shipping_threshold_aed),
            vatRatePercent: Number(settingsRow.vat_rate_percent),
            vatIncludedInPrices: Boolean(settingsRow.vat_included_in_prices),
            codEnabled: Boolean(settingsRow.cod_enabled),
            codFeeAed: Number(settingsRow.cod_fee_aed),
            whatsappBusinessNumber: settingsRow.whatsapp_business_number,
            supportEmail: settingsRow.support_email,
            announcements: settingsRow.announcements || db.settings.announcements,
            banners: settingsRow.banners || db.settings.banners,
          };
        }

        if (shipRows && shipRows.length > 0) {
          db.shippingRules = shipRows.map((r) => ({
            emirate: r.emirate as Emirate,
            emirateAr: r.emirate_ar,
            feeAed: Number(r.fee_aed),
            estimatedDaysEn: r.estimated_days_en,
            estimatedDaysAr: r.estimated_days_ar,
            isActive: Boolean(r.is_active),
          }));
        }
      } catch {
        // Fallback to local store snapshot if Supabase tables are not migrated yet
      }
    }
  }

  return db;
}

export async function updateStore(
  mutator: (db: StoreDatabase) => StoreDatabase | Promise<StoreDatabase>
): Promise<StoreDatabase> {
  const current = await ensureLocalDb();
  const next = await mutator(current);
  await saveLocalDb(next);
  return next;
}

export async function getStoreSnapshot() {
  const db = await readStore();
  return {
    settings: db.settings,
    shippingRules: db.shippingRules,
    categories: db.categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder),
    collections: db.collections.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder),
    products: db.products.filter((p) => p.isActive),
    coupons: db.coupons.filter((c) => c.isActive),
  };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const db = await readStore();
  return db.products.find((p) => p.slug === slug && p.isActive) ?? null;
}

export async function validateCouponCode(code: string, subtotalAed: number) {
  const db = await readStore();
  const normalized = code.trim().toUpperCase();
  const coupon = db.coupons.find((c) => c.code.toUpperCase() === normalized && c.isActive);
  if (!coupon) {
    return { valid: false as const, reason: "Invalid or expired promo code." };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    return { valid: false as const, reason: "This promo code has expired." };
  }
  if (coupon.maxUses !== null && coupon.timesUsed >= coupon.maxUses) {
    return { valid: false as const, reason: "Promo code usage limit reached." };
  }
  if (subtotalAed < coupon.minOrderAed) {
    return {
      valid: false as const,
      reason: `Minimum order of AED ${coupon.minOrderAed} required for ${coupon.code}.`,
    };
  }
  const discountAed =
    coupon.discountType === "percentage"
      ? Number(((subtotalAed * coupon.discountValue) / 100).toFixed(2))
      : Math.min(subtotalAed, coupon.discountValue);

  return {
    valid: true as const,
    coupon,
    discountAed,
  };
}

export async function createOrderRecord(order: Order): Promise<Order> {
  await updateStore((db) => {
    // Decrement variant stock safely
    for (const item of order.items) {
      const product = db.products.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (variant) {
        variant.stockQuantity = Math.max(0, variant.stockQuantity - item.quantity);
        if (variant.stockQuantity === 0) {
          variant.isAvailable = false;
        }
      }
      if (product) {
        product.popularityScore += item.quantity;
      }
    }

    if (order.couponCode) {
      const coupon = db.coupons.find(
        (c) => c.code.toUpperCase() === order.couponCode?.toUpperCase()
      );
      if (coupon) coupon.timesUsed += 1;
    }

    db.orders.unshift(order);
    return db;
  });

  if (isSupabaseAdminConfigured()) {
    const supabase = createSupabaseServiceClient();
    if (supabase) {
      try {
        await supabase.from("orders").insert({
          id: order.id,
          order_number: order.orderNumber,
          user_id: order.userId,
          customer_name: order.customerName,
          customer_email: order.customerEmail,
          customer_phone: order.customerPhone,
          emirate: order.emirate,
          area: order.area,
          building_name: order.buildingName,
          apartment_or_villa: order.apartmentOrVilla,
          delivery_instructions: order.deliveryInstructions || null,
          payment_method: order.paymentMethod,
          payment_status: order.paymentStatus,
          payment_provider: order.paymentProvider,
          payment_reference: order.paymentReference,
          order_status: order.orderStatus,
          delivery_status: order.deliveryStatus,
          coupon_code: order.couponCode,
          subtotal_aed: order.subtotalAed,
          discount_aed: order.discountAed,
          shipping_fee_aed: order.shippingFeeAed,
          vat_rate: order.vatRate,
          vat_aed: order.vatAed,
          total_aed: order.totalAed,
        });
      } catch {
        // Local persistence already succeeded
      }
    }
  }

  return order;
}

export async function updateOrderStatuses(
  orderId: string,
  updates: { orderStatus?: OrderStatus; deliveryStatus?: DeliveryStatus }
) {
  let updated: Order | null = null;
  await updateStore((db) => {
    const order = db.orders.find((o) => o.id === orderId);
    if (order) {
      if (updates.orderStatus) order.orderStatus = updates.orderStatus;
      if (updates.deliveryStatus) order.deliveryStatus = updates.deliveryStatus;
      updated = order;
    }
    return db;
  });
  return updated;
}

export async function subscribeNewsletter(email: string, language: Locale) {
  const normalized = email.trim().toLowerCase();
  let subscriber: NewsletterSubscriber | null = null;
  await updateStore((db) => {
    const existing = db.newsletterSubscribers.find((s) => s.email === normalized);
    if (existing) {
      existing.isActive = true;
      existing.language = language;
      subscriber = existing;
    } else {
      subscriber = {
        id: `sub-${crypto.randomUUID()}`,
        email: normalized,
        language,
        isActive: true,
        subscribedAt: new Date().toISOString(),
      };
      db.newsletterSubscribers.unshift(subscriber);
    }
    return db;
  });
  return subscriber;
}
