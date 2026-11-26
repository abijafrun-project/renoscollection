import { NextResponse } from "next/server";
import crypto from "crypto";
import { readStore, updateStore } from "@/lib/data/store";
import { setSessionCookies } from "@/lib/auth/session";
import { normalizeUaePhone } from "@/lib/uae";
import { createSupabaseServerClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const rawPhone = String(body.phone || "").trim();

    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Valid full name and email address are required." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    let formattedPhone: string | undefined;
    if (rawPhone) {
      const check = normalizeUaePhone(rawPhone);
      if (!check.valid) {
        return NextResponse.json(
          { error: "Please enter a valid UAE mobile number (+971 5x xxx xxxx)." },
          { status: 400 }
        );
      }
      formattedPhone = check.formatted;
    }

    if (isSupabaseServerConfigured()) {
      const supabase = await createSupabaseServerClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName, phone: formattedPhone, role: "customer" },
          },
        });
        if (error) {
          return NextResponse.json({ error: error.message }, { status: 400 });
        }
        if (data.user) {
          await setSessionCookies(data.user.id);
        }
      }
    }

    const db = await readStore();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const newUserId = `usr-${crypto.randomUUID()}`;
    await updateStore((store) => {
      store.users.push({
        id: newUserId,
        email,
        fullName,
        phone: formattedPhone,
        role: "customer",
        preferredLanguage: "en",
        createdAt: new Date().toISOString(),
        passwordHash: hashPassword(password),
      });
      return store;
    });

    await setSessionCookies(newUserId);
    return NextResponse.json({
      ok: true,
      user: {
        id: newUserId,
        email,
        fullName,
        phone: formattedPhone,
        role: "customer",
      },
    });
  } catch {
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
