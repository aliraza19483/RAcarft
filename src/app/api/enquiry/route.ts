import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export interface EnquiryPayload {
  name: string;
  phone: string;
  categories: string[];
  city: string;
  pin?: string;
  preferredMode: string;
  budget: string;
  notes?: string;
  photoName?: string;
}

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "data", "enquiries.json");
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return NextResponse.json({ ok: true, enquiries: Array.isArray(parsed) ? parsed : [] });
  } catch {
    return NextResponse.json({ ok: true, enquiries: [] });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<EnquiryPayload>;

    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").replace(/\D/g, "");
    const categories = Array.isArray(body.categories) ? body.categories : [];

    if (!name || phone.length < 10 || categories.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name, a valid 10-digit WhatsApp number, and at least one product category." },
        { status: 400 }
      );
    }

    const referenceId = `RC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record = {
      referenceId,
      name,
      phone,
      categories,
      isComboFreeDelivery: categories.length >= 2,
      city: body.city ?? "Hyderabad",
      pin: body.pin ?? "",
      preferredMode: body.preferredMode ?? "WhatsApp Instant Quote",
      budget: body.budget ?? "₹50,000 – ₹1,00,000",
      notes: body.notes ?? "",
      photoName: body.photoName ?? "",
      createdAt: new Date().toISOString(),
    };

    // Persist locally to data/enquiries.json so leads are never lost during MVP
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "enquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.unshift(record);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json({
      ok: true,
      referenceId,
      createdAt: record.createdAt,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process enquiry. Please try again." },
      { status: 500 }
    );
  }
}
