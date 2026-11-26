import { getStoreSnapshot } from "@/lib/data/store";
import { CollectionCatalogClient } from "@/components/catalog/CollectionCatalogClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Collections & Shop",
  description:
    "Browse RENOS Dubai hijabs, abayas, modest sets, prayer wear, and hijab accessories priced in AED.",
};

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const { products, categories, collections } = await getStoreSnapshot();

  const activeCollection = params.collection
    ? collections.find((c) => c.slug === params.collection) || null
    : null;

  const activeCategory = params.category
    ? categories.find((c) => c.slug === params.category) || null
    : null;

  const heading = activeCollection
    ? activeCollection.nameEn
    : activeCategory
    ? activeCategory.nameEn
    : params.filter === "new"
    ? "New Arrivals"
    : params.filter === "sale"
    ? "Seasonal Sale"
    : "All Modest Fashion";

  return (
    <div>
      <section className="bg-cream/65 border-b border-beige py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] tracking-[0.22em] uppercase text-gold-dark mb-2">
            RENOS DUBAI CATALOG
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-charcoal">{heading}</h1>
          {activeCollection && (
            <p className="text-sm text-charcoal/75 mt-3 max-w-2xl">
              {activeCollection.descriptionEn}
            </p>
          )}
        </div>
      </section>

      <CollectionCatalogClient
        products={products}
        categories={categories}
        activeCollection={activeCollection}
        initialCategory={params.category || ""}
        initialFilter={params.filter || ""}
        initialSort={
          params.sort === "newest" ||
          params.sort === "price-asc" ||
          params.sort === "price-desc"
            ? params.sort
            : "popularity"
        }
        initialQuery={params.q || ""}
      />
    </div>
  );
}
