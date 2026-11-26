import { NextResponse } from "next/server";
import crypto from "crypto";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { readStore, updateStore } from "@/lib/data/store";
import { normalizeUaePhone, UAE_EMIRATES } from "@/lib/uae";
import type { Emirate, SavedAddress } from "@/types/ecommerce";

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = await readStore();
  const addresses = db.addresses.filter((a) => a.userId === user.id);
  return NextResponse.json({ addresses });
}

export async function POST(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const label = String(body.label || "Home").trim();
    const recipientName = String(body.recipientName || user.fullName).trim();
    const phoneCheck = normalizeUaePhone(String(body.phone || ""));
    const emirate = String(body.emirate || "Dubai") as Emirate;
    const area = String(body.area || "").trim();
    const buildingName = String(body.buildingName || "").trim();
    const apartmentOrVilla = String(body.apartmentOrVilla || "").trim();
    const deliveryInstructions = String(body.deliveryInstructions || "").trim();

    if (!phoneCheck.valid) {
      return NextResponse.json(
        { error: "Please enter a valid UAE mobile number (+971 5x xxx xxxx)." },
        { status: 400 }
      );
    }
    if (!UAE_EMIRATES.some((e) => e.value === emirate) || !area || !buildingName || !apartmentOrVilla) {
      return NextResponse.json(
        { error: "All UAE address fields are required." },
        { status: 400 }
      );
    }

    const address: SavedAddress = {
      id: `addr-${crypto.randomUUID()}`,
      userId: user.id,
      label,
      recipientName,
      phone: phoneCheck.formatted,
      emirate,
      area,
      buildingName,
      apartmentOrVilla,
      deliveryInstructions,
      isDefault: Boolean(body.isDefault),
    };

    await updateStore((db) => {
      if (address.isDefault) {
        db.addresses.forEach((a) => {
          if (a.userId === user.id) a.isDefault = false;
        });
      }
      db.addresses.push(address);
      return db;
    });

    return NextResponse.json({ ok: true, address });
  } catch {
    return NextResponse.json({ error: "Unable to save address." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Address ID required." }, { status: 400 });

  await updateStore((db) => {
    db.addresses = db.addresses.filter((a) => !(a.id === id && a.userId === user.id));
    return db;
  });

  return NextResponse.json({ ok: true });
}
