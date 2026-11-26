import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { readStore, updateStore } from "@/lib/data/store";

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ productIds: [] });

  const db = await readStore();
  return NextResponse.json({ productIds: db.wishlists[user.id] || [] });
}

export async function POST(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const productId = String(body.productId || "");
  if (!productId) return NextResponse.json({ error: "Product ID required." }, { status: 400 });

  let list: string[] = [];
  await updateStore((db) => {
    const current = db.wishlists[user.id] || [];
    list = current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId];
    db.wishlists[user.id] = list;
    return db;
  });

  return NextResponse.json({ ok: true, productIds: list });
}
