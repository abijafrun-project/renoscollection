import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Cormorant_Garamond, Noto_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getStoreSnapshot } from "@/lib/data/store";
import { StoreProvider } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchModal } from "@/components/layout/SearchModal";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import type { Locale } from "@/types/ecommerce";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-arabic",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RENOS Dubai | Luxury Hijabs, Abayas & Modest Fashion UAE",
    template: "%s | RENOS Dubai",
  },
  description:
    "Discover timeless modest fashion in Dubai & across the UAE. Luxury Medina silk hijabs, breathable chiffon, tailored abayas, modest sets, and silk accessories priced in AED.",
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: "RENOS Dubai",
    title: "RENOS Dubai | Luxury Modest Fashion & Hijab House",
    description:
      "Elegance in Every Layer — curated modest fashion, silk hijabs, and architectural abayas designed in Dubai, UAE.",
    images: [
      {
        url: "/images/hero/hero-dubai-editorial.jpg",
        width: 1376,
        height: 768,
        alt: "RENOS Dubai Luxury Modest Fashion",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get("renos_locale")?.value;
  const initialLocale: Locale = localeCookie === "ar" ? "ar" : "en";
  const snapshot = await getStoreSnapshot();

  return (
    <html
      lang={initialLocale}
      dir={initialLocale === "ar" ? "rtl" : "ltr"}
      className={`${cormorant.variable} ${jakarta.variable} ${notoArabic.variable}`}
    >
      <body className="font-sans bg-ivory text-charcoal min-h-screen flex flex-col selection:bg-gold/25">
        <StoreProvider
          initialSettings={snapshot.settings}
          initialShippingRules={snapshot.shippingRules}
          initialLocale={initialLocale}
        >
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchModal />
          <QuickViewModal />
          <WhatsAppFloat />
        </StoreProvider>
      </body>
    </html>
  );
}
