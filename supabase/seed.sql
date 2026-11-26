-- ============================================================================
-- RENOS DUBAI - Demo Seed Data (Clearly marked demo catalog for client use)
-- Replace demo products, prices, and imagery via the Admin Dashboard (/admin).
-- ============================================================================

INSERT INTO public.store_settings (
  id,
  brand_name_en,
  brand_name_ar,
  free_shipping_threshold_aed,
  vat_rate_percent,
  vat_included_in_prices,
  cod_enabled,
  cod_fee_aed,
  whatsapp_business_number,
  support_email,
  announcements,
  banners
) VALUES (
  1,
  'RENOS',
  'رينوس',
  300.00,
  5.00,
  TRUE,
  TRUE,
  0.00,
  '971500000000',
  'concierge@renosdubai.ae',
  '[
    {"id": "ann-1", "en": "Complimentary UAE delivery on orders above AED 300", "ar": "توصيل مجاني داخل الإمارات للطلبات فوق 300 د.إ"},
    {"id": "ann-2", "en": "The Luxury Edit — New Dubai Silk & Organza Collection", "ar": "تشكيلة الفخامة الجديدة — حرير دبي والأورجانزا"},
    {"id": "ann-3", "en": "Use code RENOS10 for 10% off your first order", "ar": "استخدمي الرمز RENOS10 لخصم 10% على طلبك الأول"}
  ]'::jsonb,
  '{
    "hero": {
      "headline_en": "Elegance in Every Layer",
      "headline_ar": "أناقة في كل تفصيلة",
      "subheading_en": "Discover timeless modest fashion designed for everyday elegance.",
      "subheading_ar": "اكتشفي أزياءً محتشمة خالدة صُممت لأناقتك اليومية.",
      "image_url": "/images/hero/hero-dubai-editorial.png"
    },
    "promo": {
      "headline_en": "Your Everyday Modesty, Elevated",
      "headline_ar": "إطلالتك المحتشمة اليومية، برقيّ متجدد",
      "subheading_en": "Crafted in breathable Medina silk, bamboo modal, and fluid crepe for the UAE climate.",
      "subheading_ar": "مصممة من حرير المدينة المسامي والمودال والكريب الانسيابي الملائم لأجواء الإمارات.",
      "image_url": "/images/banners/promo-elevated.png"
    }
  }'::jsonb
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.shipping_settings (emirate, emirate_ar, fee_aed, estimated_days_en, estimated_days_ar, is_active) VALUES
  ('Dubai', 'دبي', 20.00, 'Same-day / Next business day', 'نفس اليوم / يوم العمل التالي', TRUE),
  ('Abu Dhabi', 'أبوظبي', 25.00, '1–2 business days', '1–2 يوم عمل', TRUE),
  ('Sharjah', 'الشارقة', 20.00, '1 business day', 'يوم عمل واحد', TRUE),
  ('Ajman', 'عجمان', 25.00, '1–2 business days', '1–2 يوم عمل', TRUE),
  ('Ras Al Khaimah', 'رأس الخيمة', 30.00, '2–3 business days', '2–3 أيام عمل', TRUE),
  ('Fujairah', 'الفجيرة', 30.00, '2–3 business days', '2–3 أيام عمل', TRUE),
  ('Umm Al Quwain', 'أم القيوين', 30.00, '2–3 business days', '2–3 أيام عمل', TRUE)
ON CONFLICT (emirate) DO NOTHING;

INSERT INTO public.coupons (code, description_en, description_ar, discount_type, discount_value, min_order_aed, is_active) VALUES
  ('RENOS10', '10% welcome privilege on orders AED 150+', 'خصم ترحيبي 10% للطلبات من 150 د.إ', 'percentage', 10.00, 150.00, TRUE),
  ('DUBAI50', 'AED 50 off luxury abayas & orders AED 450+', 'خصم 50 د.إ للطلبات من 450 د.إ', 'fixed_aed', 50.00, 450.00, TRUE)
ON CONFLICT (code) DO NOTHING;
