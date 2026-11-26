import { NextResponse } from "next/server";
import { subscribeNewsletter } from "@/lib/data/store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim();
    const language = body.language === "ar" ? "ar" : "en";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const subscriber = await subscribeNewsletter(email, language);
    return NextResponse.json({ ok: true, subscriber });
  } catch {
    return NextResponse.json(
      { error: "Failed to process subscription." },
      { status: 500 }
    );
  }
}
