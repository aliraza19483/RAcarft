import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "cart_orders.json");

async function readOrders(): Promise<unknown[]> {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET() {
  const orders = await readOrders();
  return NextResponse.json({ ok: true, orders });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").replace(/\D/g, "");
    const city = String(body?.city ?? "").trim();
    const items = Array.isArray(body?.items) ? body.items : [];

    if (!name || phone.length < 10 || items.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name, 10-digit WhatsApp number, and at least 1 customized look in your cart." },
        { status: 400 }
      );
    }

    const orderId = `RC-LOOK-${Date.now().toString(36).toUpperCase().slice(-5)}`;
    const record = {
      orderId,
      name,
      phone,
      city: city || "Telangana",
      pin: String(body?.pin ?? ""),
      notes: String(body?.notes ?? ""),
      items,
      createdAt: new Date().toISOString(),
    };

    await fs.mkdir(DATA_DIR, { recursive: true });
    const existing = await readOrders();
    existing.unshift(record);
    await fs.writeFile(ORDERS_FILE, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({ ok: true, orderId, createdAt: record.createdAt });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to submit bespoke cart. Please try again." },
      { status: 500 }
    );
  }
}
