import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { createSupabaseServiceClient, isSupabaseAdminConfigured } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin authorization required." }, { status: 403 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif"];
    if (!allowed.includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, or AVIF images are allowed." },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop() || "jpg";
    const filename = `renos-${crypto.randomUUID().slice(0, 10)}.${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    if (isSupabaseAdminConfigured()) {
      const supabase = createSupabaseServiceClient();
      if (supabase) {
        const { error } = await supabase.storage
          .from("product-images")
          .upload(filename, bytes, { contentType: file.type, upsert: true });

        if (!error) {
          const { data } = supabase.storage.from("product-images").getPublicUrl(filename);
          return NextResponse.json({ ok: true, url: data.publicUrl, storage: "supabase" });
        }
      }
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, filename), bytes);
    return NextResponse.json({ ok: true, url: `/uploads/${filename}`, storage: "local" });
  } catch {
    return NextResponse.json({ error: "Image upload failed." }, { status: 500 });
  }
}
