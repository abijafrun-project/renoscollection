import { NextResponse } from "next/server";
import { getStoreSnapshot } from "@/lib/data/store";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const limit = Number(searchParams.get("limit") || "50");
  const { products } = await getStoreSnapshot();

  const filtered = q
    ? products.filter(
        (p) =>
          p.nameEn.toLowerCase().includes(q) ||
          p.nameAr.includes(q) ||
          p.categoryNameEn.toLowerCase().includes(q) ||
          p.fabricEn.toLowerCase().includes(q) ||
          p.shortDescriptionEn.toLowerCase().includes(q)
      )
    : products;

  return NextResponse.json({
    products: filtered.slice(0, Math.max(1, limit)),
    total: filtered.length,
  });
}
