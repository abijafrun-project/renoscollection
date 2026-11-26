import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { readStore } from "@/lib/data/store";

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = await readStore();
  const orders = db.orders.filter(
    (o) =>
      o.userId === user.id ||
      o.customerEmail.toLowerCase() === user.email.toLowerCase()
  );
  return NextResponse.json({ orders });
}
