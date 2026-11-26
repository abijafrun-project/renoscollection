import { notFound } from "next/navigation";
import Image from "next/image";
import { getStoreSnapshot } from "@/lib/data/store";
import { CollectionCatalogClient } from "@/components/catalog/CollectionCatalogClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { collections } = await getStoreSnapshot();
  const col = collections.find((c) => c.slug === slug);
  if (!col) return { title: "Collection" };
  return {
    title: col.nameEn,
    description: col.descriptionEn,
    openGraph: {
      title: `${col.nameEn} | RENOS Dubai`,
      description: col.descriptionEn,
      images: [{ url: col.heroImageUrl }],
    },
  };
}

export default async function CollectionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { products, categories, collections } = await getStoreSnapshot();
  const collection = collections.find((c) => c.slug === slug);

  if (!collection) notFound();

  return (
    <div>
      <section className="relative bg-charcoal text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={collection.heroImageUrl}
            alt={collection.nameEn}
            fill
            sizes="100vw"
            className="object-cover opacity-45"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.22em] uppercase text-gold mb-2">
            {collection.subtitleEn}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory">{collection.nameEn}</h1>
          <p className="text-sm text-ivory/85 mt-3 max-w-xl">{collection.descriptionEn}</p>
        </div>
      </section>

      <CollectionCatalogClient
        products={products}
        categories={categories}
        activeCollection={collection}
      />
    </div>
  );
}
