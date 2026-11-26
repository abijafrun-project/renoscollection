import crypto from "crypto";
import { cookies } from "next/headers";
import { readStore } from "@/lib/data/store";
import { createSupabaseServerClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import type { UserProfile } from "@/types/ecommerce";

const SESSION_COOKIE = "renos_session";
const USER_ID_COOKIE = "renos_user_id";

function getSecret(): string {
  return (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.STRIPE_SECRET_KEY ||
    "renos-dubai-local-session-secret-key"
  );
}

export function signSessionToken(userId: string): string {
  const payload = Buffer.from(JSON.stringify({ uid: userId, iat: Date.now() })).toString(
    "base64url"
  );
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): string | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return parsed.uid || null;
  } catch {
    return null;
  }
}

export async function setSessionCookies(userId: string) {
  const cookieStore = await cookies();
  const token = signSessionToken(userId);
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  cookieStore.set(USER_ID_COOKIE, userId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearSessionCookies() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  cookieStore.delete(USER_ID_COOKIE);
}

export async function getAuthenticatedUser(): Promise<UserProfile | null> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const db = await readStore();
        const localProfile = db.users.find((u) => u.email === user.email);
        return (
          localProfile || {
            id: user.id,
            email: user.email || "",
            fullName: String(user.user_metadata?.full_name || user.email || "Guest"),
            phone: user.user_metadata?.phone,
            role: user.user_metadata?.role === "admin" ? "admin" : "customer",
            preferredLanguage: "en",
            createdAt: user.created_at,
          }
        );
      }
    }
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const uid = verifySessionToken(token);
  if (!uid) return null;

  const db = await readStore();
  const found = db.users.find((u) => u.id === uid);
  if (!found) return null;
  const { passwordHash: _ignored, ...safeProfile } = found;
  return safeProfile;
}
