import { NextResponse } from "next/server";
import { clearSessionCookies } from "@/lib/auth/session";
import { createSupabaseServerClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

export async function POST() {
  if (isSupabaseServerConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
  }
  await clearSessionCookies();
  return NextResponse.json({ ok: true });
}
