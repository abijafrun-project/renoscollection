import { NextResponse } from "next/server";
import { validateCouponCode } from "@/lib/data/store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const code = String(body.code || "");
    const subtotalAed = Number(body.subtotalAed || 0);
    const result = await validateCouponCode(code, subtotalAed);
    return NextResponse.json(result, { status: result.valid ? 200 : 400 });
  } catch {
    return NextResponse.json(
      { valid: false, reason: "Invalid request payload." },
      { status: 400 }
    );
  }
}
