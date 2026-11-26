import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getStoreSnapshot } from "@/lib/data/store";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  const primary =
    product.images.find((i) => i.isPrimary)?.imageUrl ||
    product.images[0]?.imageUrl ||
    "/images/products/medina-silk-sand.jpg";

  return {
    title: product.nameEn,
    description: product.shortDescriptionEn,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.nameEn} | RENOS Dubai`,
      description: product.shortDescriptionEn,
      images: [{ url: primary }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, snapshot] = await Promise.all([
    getProductBySlug(slug),
    getStoreSnapshot(),
  ]);

  if (!product) notFound();

  const related = snapshot.products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.categoryId === product.categoryId ? 1 : 0;
      const bMatch = b.categoryId === product.categoryId ? 1 : 0;
      return bMatch - aMatch || b.popularityScore - a.popularityScore;
    })
    .slice(0, 4);

  const primaryImage =
    product.images.find((i) => i.isPrimary)?.imageUrl || product.images[0]?.imageUrl;

  const hasStock = product.variants.some((v) => v.isAvailable && v.stockQuantity > 0);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.nameEn,
    description: product.descriptionEn,
    sku: product.sku,
    image: primaryImage ? `${siteUrl}${primaryImage}` : undefined,
    brand: { "@type": "Brand", name: "RENOS Dubai" },
    offers: {
      "@type": "Offer",
      priceCurrency: "AED",
      price: product.priceAed,
      availability: hasStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${siteUrl}/products/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient product={product} relatedProducts={related} />
    </>
  );
}
