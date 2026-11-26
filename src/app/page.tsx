import { getStoreSnapshot } from "@/lib/data/store";
import { HomeClient } from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { products, collections } = await getStoreSnapshot();

  const bestSellers = [...products]
    .filter((p) => p.isBestSeller)
    .sort((a, b) => b.popularityScore - a.popularityScore);

  const newArrivals = [...products]
    .filter((p) => p.isNewArrival)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <HomeClient
      bestSellers={bestSellers.length > 0 ? bestSellers : products.slice(0, 8)}
      newArrivals={newArrivals.length > 0 ? newArrivals : products.slice(0, 6)}
      collections={collections}
    />
  );
}
