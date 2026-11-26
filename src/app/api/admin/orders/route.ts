import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { updateOrderStatuses } from "@/lib/data/store";

export async function PATCH(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const orderId = String(body.orderId || "");
    if (!orderId) return NextResponse.json({ error: "Order ID required." }, { status: 400 });

    const updated = await updateOrderStatuses(orderId, {
      orderStatus: body.orderStatus,
      deliveryStatus: body.deliveryStatus,
    });

    return NextResponse.json({ ok: true, order: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update order." }, { status: 500 });
  }
}
