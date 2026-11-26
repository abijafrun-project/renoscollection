import { NextResponse } from "next/server";
import { readStore, verifyPassword } from "@/lib/data/store";
import { setSessionCookies } from "@/lib/auth/session";
import { createSupabaseServerClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    if (isSupabaseServerConfigured()) {
      const supabase = await createSupabaseServerClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (!error && data.user) {
          await setSessionCookies(data.user.id);
          return NextResponse.json({
            ok: true,
            user: {
              id: data.user.id,
              email: data.user.email,
              fullName: data.user.user_metadata?.full_name || data.user.email,
              role: data.user.user_metadata?.role === "admin" ? "admin" : "customer",
            },
          });
        }
      }
    }

    const db = await readStore();
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await setSessionCookies(user.id);
    const { passwordHash: _ignored, ...safeUser } = user;
    return NextResponse.json({ ok: true, user: safeUser });
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
