"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DICTIONARY, type Dictionary } from "@/lib/i18n/translations";
import type {
  CartItem,
  Coupon,
  Locale,
  Product,
  ProductVariant,
  ShippingRule,
  StoreSettings,
  UserProfile,
} from "@/types/ecommerce";

interface StoreContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  dict: Dictionary;
  isRtl: boolean;
  settings: StoreSettings;
  shippingRules: ShippingRule[];
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  appliedCoupon: Coupon | null;
  discountAed: number;
  applyCoupon: (code: string) => Promise<{ ok: boolean; message: string }>;
  removeCoupon: () => void;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeFromCart: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  user: UserProfile | null;
  refreshUser: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "renos_cart_v1";
const WISHLIST_STORAGE_KEY = "renos_wishlist_v1";
const COUPON_STORAGE_KEY = "renos_coupon_v1";
const LOCALE_STORAGE_KEY = "renos_locale_v1";

export function StoreProvider({
  children,
  initialSettings,
  initialShippingRules,
  initialLocale = "en",
}: {
  children: React.ReactNode;
  initialSettings: StoreSettings;
  initialShippingRules: ShippingRule[];
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [settings] = useState<StoreSettings>(initialSettings);
  const [shippingRules] = useState<ShippingRule[]>(initialShippingRules);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
      }
    } catch {
      // Ignore network errors on hydration
    }
  }, []);

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
      if (savedLocale === "ar" || savedLocale === "en") {
        setLocaleState(savedLocale);
      }
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) setWishlistIds(JSON.parse(savedWishlist));

      const savedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
      if (savedCoupon) setAppliedCoupon(JSON.parse(savedCoupon));
    } catch {
      // Ignore malformed storage
    }
    setHydrated(true);
    refreshUser();
  }, [refreshUser]);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      document.cookie = `renos_locale=${locale}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      // Ignore cookie write errors
    }
  }, [locale, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {}
  }, [wishlistIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (appliedCoupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {}
  }, [appliedCoupon, hydrated]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      if (!variant.isAvailable || variant.stockQuantity <= 0) return;

      const variantImage =
        product.images.find((img) => img.variantId === variant.id)?.imageUrl ||
        product.images.find((img) => img.isPrimary)?.imageUrl ||
        product.images[0]?.imageUrl ||
        "/images/products/medina-silk-sand.jpg";

      const unitPriceAed = variant.priceOverrideAed ?? product.priceAed;

      setCart((prev) => {
        const existing = prev.find((item) => item.variantId === variant.id);
        if (existing) {
          const nextQty = Math.min(variant.stockQuantity, existing.quantity + quantity);
          return prev.map((item) =>
            item.variantId === variant.id ? { ...item, quantity: nextQty, maxStock: variant.stockQuantity } : item
          );
        }
        return [
          ...prev,
          {
            id: `${product.id}:${variant.id}`,
            productId: product.id,
            variantId: variant.id,
            slug: product.slug,
            nameEn: product.nameEn,
            nameAr: product.nameAr,
            colorNameEn: variant.colorNameEn,
            colorNameAr: variant.colorNameAr,
            colorHex: variant.colorHex,
            size: variant.size,
            sku: variant.sku,
            unitPriceAed,
            compareAtPriceAed: product.compareAtPriceAed,
            imageUrl: variantImage,
            quantity: Math.min(variant.stockQuantity, Math.max(1, quantity)),
            maxStock: variant.stockQuantity,
          },
        ];
      });
      setIsCartOpen(true);
    },
    []
  );

  const removeFromCart = useCallback((variantId: string) => {
    setCart((prev) => prev.filter((item) => item.variantId !== variantId));
  }, []);

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.variantId !== variantId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.variantId === variantId
          ? { ...item, quantity: Math.min(item.maxStock, quantity) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => Number(cart.reduce((sum, item) => sum + item.unitPriceAed * item.quantity, 0).toFixed(2)),
    [cart]
  );

  const discountAed = useMemo(() => {
    if (!appliedCoupon || cartSubtotal < appliedCoupon.minOrderAed) return 0;
    if (appliedCoupon.discountType === "percentage") {
      return Number(((cartSubtotal * appliedCoupon.discountValue) / 100).toFixed(2));
    }
    return Math.min(cartSubtotal, appliedCoupon.discountValue);
  }, [appliedCoupon, cartSubtotal]);

  const applyCoupon = useCallback(
    async (code: string) => {
      try {
        const res = await fetch("/api/coupons/validate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, subtotalAed: cartSubtotal }),
        });
        const data = await res.json();
        if (!res.ok || !data.valid) {
          return { ok: false, message: data.reason || "Invalid promo code." };
        }
        setAppliedCoupon(data.coupon);
        return { ok: true, message: `${data.coupon.code} applied.` };
      } catch {
        return { ok: false, message: "Unable to validate promo code right now." };
      }
    },
    [cartSubtotal]
  );

  const removeCoupon = useCallback(() => setAppliedCoupon(null), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        if (user) {
          fetch("/api/account/wishlist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId }),
          }).catch(() => {});
        }
        return next;
      });
    },
    [user]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const value: StoreContextValue = {
    locale,
    setLocale,
    dict: DICTIONARY[locale],
    isRtl: locale === "ar",
    settings,
    shippingRules,
    cart,
    cartCount,
    cartSubtotal,
    appliedCoupon,
    discountAed,
    applyCoupon,
    removeCoupon,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    wishlistIds,
    toggleWishlist,
    isWishlisted,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    user,
    refreshUser,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
