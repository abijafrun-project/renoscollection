import type { Locale } from "@/types/ecommerce";

export interface Dictionary {
  brandTagline: string;
  nav: {
    hijabs: string;
    abayas: string;
    modestWear: string;
    accessories: string;
    newArrivals: string;
    bestSellers: string;
    sale: string;
    shopAll: string;
    searchPlaceholder: string;
    searchLabel: string;
    account: string;
    wishlist: string;
    bag: string;
    menu: string;
  };
  hero: {
    eyebrow: string;
    shopNewArrivals: string;
    exploreCollection: string;
  };
  sections: {
    shopByCategory: string;
    shopByCategorySub: string;
    bestSellers: string;
    bestSellersSub: string;
    newArrivals: string;
    newArrivalsSub: string;
    viewAll: string;
    shopByCollection: string;
    shopByCollectionSub: string;
    brandStoryEyebrow: string;
    brandStoryHeadline: string;
    brandStoryBody: string;
    brandStoryCta: string;
    trustTitle: string;
    newsletterHeadline: string;
    newsletterSub: string;
    newsletterPlaceholder: string;
    newsletterCta: string;
    newsletterSuccess: string;
  };
  trust: {
    secureTitle: string;
    secureDesc: string;
    deliveryTitle: string;
    deliveryDesc: string;
    returnsTitle: string;
    returnsDesc: string;
    supportTitle: string;
    supportDesc: string;
  };
  product: {
    quickView: string;
    addToBag: string;
    added: string;
    buyNow: string;
    outOfStock: string;
    lowStock: string;
    inStock: string;
    selectColor: string;
    selectSize: string;
    quantity: string;
    enquireWhatsapp: string;
    description: string;
    fabricDetails: string;
    careInstructions: string;
    deliveryInfo: string;
    returnInfo: string;
    relatedProducts: string;
    demoNote: string;
    vatIncluded: string;
    vatExcluded: string;
    saleBadge: string;
    newBadge: string;
  };
  catalog: {
    filters: string;
    clearAll: string;
    category: string;
    priceRange: string;
    color: string;
    fabric: string;
    availability: string;
    inStockOnly: string;
    sortBy: string;
    sortPopularity: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    resultsCount: string;
    loadMore: string;
    noProducts: string;
  };
  cart: {
    title: string;
    empty: string;
    continueShopping: string;
    subtotal: string;
    discount: string;
    shipping: string;
    free: string;
    calculatedAtCheckout: string;
    total: string;
    couponPlaceholder: string;
    applyCoupon: string;
    removeCoupon: string;
    freeShippingUnlocked: string;
    awayFromFreeShipping: string;
    proceedToCheckout: string;
    viewBag: string;
    remove: string;
  };
  checkout: {
    title: string;
    contactDetails: string;
    deliveryAddress: string;
    paymentMethod: string;
    orderSummary: string;
    fullName: string;
    email: string;
    uaeMobile: string;
    emirate: string;
    area: string;
    buildingName: string;
    apartmentOrVilla: string;
    deliveryInstructions: string;
    estimatedDelivery: string;
    cardPayment: string;
    cardDesc: string;
    codPayment: string;
    codDesc: string;
    placeOrder: string;
    processing: string;
    vatLabel: string;
    gatewayNotice: string;
  };
  footer: {
    about: string;
    contact: string;
    shipping: string;
    returns: string;
    privacy: string;
    terms: string;
    faqs: string;
    followUs: string;
    careLinks: string;
    maisonLinks: string;
    paymentsAccepted: string;
    copyright: string;
  };
  whatsapp: {
    floatingLabel: string;
    productTemplate: (name: string, color: string, price: string, url: string) => string;
    supportTemplate: string;
  };
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  en: {
    brandTagline: "Dubai Luxury Modest Atelier",
    nav: {
      hijabs: "HIJABS",
      abayas: "ABAYAS",
      modestWear: "MODEST WEAR",
      accessories: "ACCESSORIES",
      newArrivals: "NEW ARRIVALS",
      bestSellers: "BEST SELLERS",
      sale: "SALE",
      shopAll: "Shop All",
      searchPlaceholder: "Search hijabs, abayas, fabrics...",
      searchLabel: "Search",
      account: "Account",
      wishlist: "Wishlist",
      bag: "Bag",
      menu: "Menu",
    },
    hero: {
      eyebrow: "DUBAI ATELIER · CURATED MODESTY",
      shopNewArrivals: "Shop New Arrivals",
      exploreCollection: "Explore Collection",
    },
    sections: {
      shopByCategory: "Shop by Category",
      shopByCategorySub: "Thoughtfully tailored silhouettes and breathable fabrics curated for the UAE climate.",
      bestSellers: "Best Sellers",
      bestSellersSub: "Signature pieces loved by women across Dubai and the Emirates.",
      newArrivals: "New Arrivals",
      newArrivalsSub: "Freshly landed seasonal editions from our Dubai atelier.",
      viewAll: "View All",
      shopByCollection: "Shop by Collection",
      shopByCollectionSub: "Distinct edits crafted for daily ease, office refinement, and Ramadan & Eid evenings.",
      brandStoryEyebrow: "OUR ATELIER IN DUBAI",
      brandStoryHeadline: "Modesty Meets Modern Elegance",
      brandStoryBody:
        "Born in Dubai, RENOS bridges architectural simplicity with timeless modesty. Every hijab, abaya, and modest ensemble is cut from breathable Medina silk, bamboo modal, and airy georgette—finished in serene desert tones that move effortlessly from morning meetings to evening gatherings.",
      brandStoryCta: "Discover Our Story",
      trustTitle: "The RENOS Standard",
      newsletterHeadline: "Join Our Community",
      newsletterSub: "Receive private previews of seasonal capsules, restock notes, and Ramadan edits.",
      newsletterPlaceholder: "Enter your email address",
      newsletterCta: "Subscribe",
      newsletterSuccess: "Thank you for joining the RENOS Dubai journal.",
    },
    trust: {
      secureTitle: "Secure Payments",
      secureDesc: "Encrypted UAE card checkout and verified Cash on Delivery options.",
      deliveryTitle: "UAE Delivery",
      deliveryDesc: "Dedicated courier dispatch across Dubai, Abu Dhabi, and all seven Emirates.",
      returnsTitle: "Easy Returns",
      returnsDesc: "Hassle-free 14-day exchanges and returns on unworn items with tags.",
      supportTitle: "Customer Support",
      supportDesc: "Direct styling and order assistance via our Dubai WhatsApp concierge.",
    },
    product: {
      quickView: "Quick View",
      addToBag: "Add to Bag",
      added: "Added to Bag",
      buyNow: "Buy Now",
      outOfStock: "Out of Stock",
      lowStock: "Low Stock",
      inStock: "In Stock",
      selectColor: "Colour",
      selectSize: "Size",
      quantity: "Quantity",
      enquireWhatsapp: "Enquire on WhatsApp",
      description: "Design Notes",
      fabricDetails: "Fabric & Material",
      careInstructions: "Care Instructions",
      deliveryInfo: "UAE Delivery Information",
      returnInfo: "Return & Exchange Policy",
      relatedProducts: "Complete the Look",
      demoNote: "Demo Atelier Catalog Item — configurable in Admin",
      vatIncluded: "Inclusive of UAE VAT",
      vatExcluded: "Plus applicable UAE VAT",
      saleBadge: "Sale",
      newBadge: "New",
    },
    catalog: {
      filters: "Filters",
      clearAll: "Clear All",
      category: "Category",
      priceRange: "Price (AED)",
      color: "Colour",
      fabric: "Fabric",
      availability: "Availability",
      inStockOnly: "In stock only",
      sortBy: "Sort",
      sortPopularity: "Popularity",
      sortNewest: "Newest",
      sortPriceAsc: "Price: Low to High",
      sortPriceDesc: "Price: High to Low",
      resultsCount: "pieces",
      loadMore: "Load More Pieces",
      noProducts: "No pieces match your current filters.",
    },
    cart: {
      title: "Shopping Bag",
      empty: "Your shopping bag is currently empty.",
      continueShopping: "Explore Collection",
      subtotal: "Subtotal",
      discount: "Privilege Discount",
      shipping: "UAE Delivery",
      free: "Complimentary",
      calculatedAtCheckout: "Calculated at checkout",
      total: "Estimated Total",
      couponPlaceholder: "Promo code (e.g. RENOS10)",
      applyCoupon: "Apply",
      removeCoupon: "Remove",
      freeShippingUnlocked: "You have unlocked complimentary UAE delivery.",
      awayFromFreeShipping: "away from complimentary UAE delivery",
      proceedToCheckout: "Proceed to Checkout",
      viewBag: "View Full Bag",
      remove: "Remove",
    },
    checkout: {
      title: "UAE Checkout",
      contactDetails: "1. Contact Details",
      deliveryAddress: "2. UAE Delivery Address",
      paymentMethod: "3. Payment Method",
      orderSummary: "Order Summary",
      fullName: "Full Name",
      email: "Email Address",
      uaeMobile: "UAE Mobile Number (+971 5x xxx xxxx)",
      emirate: "Emirate",
      area: "Area / Community (e.g. Jumeirah, Downtown, Al Reem)",
      buildingName: "Building / Street Name",
      apartmentOrVilla: "Apartment / Villa Number",
      deliveryInstructions: "Delivery Instructions (Optional)",
      estimatedDelivery: "Estimated delivery",
      cardPayment: "Credit / Debit Card (UAE Gateway)",
      cardDesc: "Processed securely server-side via configured UAE payment provider. Card numbers are never stored.",
      codPayment: "Cash on Delivery",
      codDesc: "Pay in cash upon courier arrival at your UAE address.",
      placeOrder: "Complete Order",
      processing: "Processing...",
      vatLabel: "UAE VAT",
      gatewayNotice:
        "Server-side card gateway requires active merchant credentials in environment configuration. Select Cash on Delivery (when enabled) or configure Stripe / Telr / Network International keys.",
    },
    footer: {
      about: "About Us",
      contact: "Contact Us",
      shipping: "Shipping Policy",
      returns: "Return & Refund Policy",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      faqs: "FAQs",
      followUs: "Connect",
      careLinks: "Client Care",
      maisonLinks: "Maison RENOS",
      paymentsAccepted: "Accepted in UAE",
      copyright: "RENOS Dubai. Crafted for modern modesty across the United Arab Emirates.",
    },
    whatsapp: {
      floatingLabel: "WhatsApp Concierge",
      productTemplate: (name, color, price, url) =>
        `Hello RENOS Dubai Concierge, I would like to enquire about:\n• Piece: ${name}\n• Colour: ${color}\n• Price: ${price}\n• Link: ${url}`,
      supportTemplate: "Hello RENOS Dubai Concierge, I would like assistance with an order or styling enquiry.",
    },
  },
  ar: {
    brandTagline: "دار رينوس للأزياء المحتشمة الفاخرة · دبي",
    nav: {
      hijabs: "الحجاب",
      abayas: "العبايات",
      modestWear: "أزياء محتشمة",
      accessories: "الإكسسوارات",
      newArrivals: "وصل حديثاً",
      bestSellers: "الأكثر مبيعاً",
      sale: "تخفيضات",
      shopAll: "تسوقي الكل",
      searchPlaceholder: "ابحثي عن الحجاب، العبايات، الأقمشة...",
      searchLabel: "بحث",
      account: "حسابي",
      wishlist: "المفضلة",
      bag: "الحقيبة",
      menu: "القائمة",
    },
    hero: {
      eyebrow: "دار دبي · أناقة محتشمة منتقاة",
      shopNewArrivals: "تسوقي الجديد",
      exploreCollection: "استكشفي التشكيلة",
    },
    sections: {
      shopByCategory: "تسوقي حسب الفئة",
      shopByCategorySub: "قصّات متقنة وأقمشة مسامية منتقاة بعناية لأجواء الإمارات.",
      bestSellers: "الأكثر مبيعاً",
      bestSellersSub: "تصاميم رينوس المفضلة لدى السيدات في دبي والإمارات.",
      newArrivals: "وصل حديثاً",
      newArrivalsSub: "أحدث الإصدارات الموسمية من أتيليه رينوس في دبي.",
      viewAll: "عرض الكل",
      shopByCollection: "تسوقي حسب المجموعة",
      shopByCollectionSub: "تشكيلات مصممة لإطلالاتك اليومية، العمل، وأمسيات رمضان والعيد.",
      brandStoryEyebrow: "أتيليه رينوس في دبي",
      brandStoryHeadline: "حيث يلتقي الاحتشام بالأناقة العصرية",
      brandStoryBody:
        "وُلدت رينوس في دبي لتجمع بين البساطة المعمارية والاحتشام الخالد. تُحاك كل قطعة من حرير المدينة المسامي والمودال والشيفون الانسيابي بدرجات صحراوية هادئة ترافقك بأناقة من الصباح حتى المساء.",
      brandStoryCta: "اكتشفي قصتنا",
      trustTitle: "معايير رينوس",
      newsletterHeadline: "انضمي إلى مجتمعنا",
      newsletterSub: "احصلي على دعوات حصرية للمجموعات الجديدة وإصدارات رمضان والعيد.",
      newsletterPlaceholder: "أدخلي بريدك الإلكتروني",
      newsletterCta: "اشتراك",
      newsletterSuccess: "شكراً لانضمامك إلى مجتمع رينوس دبي.",
    },
    trust: {
      secureTitle: "دفع إلكتروني آمن",
      secureDesc: "معاملات مشفرة عبر بوابات الدفع المعتمدة في الإمارات أو الدفع عند الاستلام.",
      deliveryTitle: "توصيل لجميع الإمارات",
      deliveryDesc: "شحن موثوق إلى دبي وأبوظبي والشارقة وكافة الإمارات السبع.",
      returnsTitle: "استبدال واسترجاع سهل",
      returnsDesc: "إرجاع واستبدال ميسر خلال 14 يوماً للقطع غير المستخدمة.",
      supportTitle: "خدمة عملاء مخصصة",
      supportDesc: "تواصلي مباشرة مع فريق خدمة العملاء في دبي عبر واتساب.",
    },
    product: {
      quickView: "نظرة سريعة",
      addToBag: "أضيفي إلى الحقيبة",
      added: "تمت الإضافة",
      buyNow: "اشتري الآن",
      outOfStock: "نفد المخزون",
      lowStock: "كمية محدودة",
      inStock: "متوفر",
      selectColor: "اللون",
      selectSize: "المقاس",
      quantity: "الكمية",
      enquireWhatsapp: "استفسري عبر واتساب",
      description: "تفاصيل التصميم",
      fabricDetails: "الخامة والقماش",
      careInstructions: "تعليمات العناية",
      deliveryInfo: "معلومات التوصيل في الإمارات",
      returnInfo: "سياسة الاسترجاع والاستبدال",
      relatedProducts: "أكملي إطلالتك",
      demoNote: "منتج تجريبي قابل للتعديل من لوحة التحكم",
      vatIncluded: "شامل ضريبة القيمة المضافة",
      vatExcluded: "تُضاف ضريبة القيمة المضافة",
      saleBadge: "عرض",
      newBadge: "جديد",
    },
    catalog: {
      filters: "تصفية",
      clearAll: "مسح الكل",
      category: "الفئة",
      priceRange: "السعر (د.إ)",
      color: "اللون",
      fabric: "القماش",
      availability: "التوفر",
      inStockOnly: "المتوفر فقط",
      sortBy: "ترتيب حسب",
      sortPopularity: "الأكثر طلباً",
      sortNewest: "الأحدث",
      sortPriceAsc: "السعر: من الأقل إلى الأعلى",
      sortPriceDesc: "السعر: من الأعلى إلى الأقل",
      resultsCount: "قطعة",
      loadMore: "عرض المزيد",
      noProducts: "لا توجد قطع مطابقة لخيارات التصفية الحالية.",
    },
    cart: {
      title: "حقيبة التسوق",
      empty: "حقيبة التسوق فارغة حالياً.",
      continueShopping: "استكشفي التشكيلة",
      subtotal: "المجموع الفرعي",
      discount: "الخصم",
      shipping: "التوصيل داخل الإمارات",
      free: "مجاني",
      calculatedAtCheckout: "يُحسب عند إتمام الطلب",
      total: "الإجمالي التقديري",
      couponPlaceholder: "رمز الخصم (مثال: RENOS10)",
      applyCoupon: "تطبيق",
      removeCoupon: "إزالة",
      freeShippingUnlocked: "لقد حصلتِ على توصيل مجاني داخل الإمارات.",
      awayFromFreeShipping: "متبقي للحصول على توصيل مجاني داخل الإمارات",
      proceedToCheckout: "إتمام الطلب",
      viewBag: "عرض الحقيبة",
      remove: "حذف",
    },
    checkout: {
      title: "إتمام الطلب — الإمارات",
      contactDetails: "١. بيانات التواصل",
      deliveryAddress: "٢. عنوان التوصيل في الإمارات",
      paymentMethod: "٣. طريقة الدفع",
      orderSummary: "ملخص الطلب",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      uaeMobile: "رقم الهاتف الإماراتي (+971 5x xxx xxxx)",
      emirate: "الإمارة",
      area: "المنطقة / الحي",
      buildingName: "اسم المبنى / الشارع",
      apartmentOrVilla: "رقم الشقة / الفيلا",
      deliveryInstructions: "ملاحظات التوصيل (اختياري)",
      estimatedDelivery: "مدة التوصيل المتوقعة",
      cardPayment: "بطاقة ائتمان / خصم (بوابة دفع إماراتية)",
      cardDesc: "تُعالج المعاملة عبر الخادم بأمان دون حفظ بيانات البطاقة.",
      codPayment: "الدفع عند الاستلام",
      codDesc: "ادفعي نقداً عند وصول المندوب إلى عنوانك في الإمارات.",
      placeOrder: "تأكيد الطلب",
      processing: "جاري التنفيذ...",
      vatLabel: "ضريبة القيمة المضافة",
      gatewayNotice:
        "يتطلب الدفع بالبطاقة تفعيل مفاتيح بوابة الدفع في إعدادات البيئة. يمكنك اختيار الدفع عند الاستلام أو تفعيل Stripe / Telr / Network International.",
    },
    footer: {
      about: "من نحن",
      contact: "تواصلي معنا",
      shipping: "سياسة الشحن",
      returns: "سياسة الاسترجاع والاسترداد",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      faqs: "الأسئلة الشائعة",
      followUs: "تواصلي معنا",
      careLinks: "خدمة العميلات",
      maisonLinks: "دار رينوس",
      paymentsAccepted: "وسائل الدفع في الإمارات",
      copyright: "رينوس دبي. صُمم للأناقة المحتشمة العصرية في دولة الإمارات العربية المتحدة.",
    },
    whatsapp: {
      floatingLabel: "مساعدة واتساب",
      productTemplate: (name, color, price, url) =>
        `مرحباً فريق رينوس دبي، أود الاستفسار عن:\n• القطعة: ${name}\n• اللون: ${color}\n• السعر: ${price}\n• الرابط: ${url}`,
      supportTemplate: "مرحباً فريق رينوس دبي، أحتاج إلى مساعدة بخصوص طلب أو استفسار.",
    },
  },
};
