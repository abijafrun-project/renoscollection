import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { updateStore } from "@/lib/data/store";
import { normalizeUaePhone } from "@/lib/uae";

export async function GET() {
  const user = await getAuthenticatedUser();
  return NextResponse.json({ user });
}

export async function PATCH(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const fullName = String(body.fullName || user.fullName).trim();
  const preferredLanguage = body.preferredLanguage === "ar" ? "ar" : "en";
  let phone = user.phone;

  if (body.phone !== undefined) {
    const raw = String(body.phone || "").trim();
    if (!raw) {
      phone = undefined;
    } else {
      const check = normalizeUaePhone(raw);
      if (!check.valid) {
        return NextResponse.json(
          { error: "Please enter a valid UAE mobile number (+971 5x xxx xxxx)." },
          { status: 400 }
        );
      }
      phone = check.formatted;
    }
  }

  let updatedUser = user;
  await updateStore((db) => {
    const record = db.users.find((u) => u.id === user.id);
    if (record) {
      record.fullName = fullName;
      record.phone = phone;
      record.preferredLanguage = preferredLanguage;
      const { passwordHash: _ignored, ...safe } = record;
      updatedUser = safe;
    }
    return db;
  });

  return NextResponse.json({ ok: true, user: updatedUser });
}
