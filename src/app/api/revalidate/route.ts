import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { clearPartnerSlugCache } from "@/lib/partnersQuery";
import { clearDoctorSlugCache } from "@/lib/doctorsQuery";

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

// Supabase Database Webhook target: {type, table, record, old_record}
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ error: "REVALIDATE_SECRET not set" }, { status: 500 });
  if (!safeEqual(request.headers.get("x-revalidate-secret") ?? "", secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const table = body?.table;
  if (table !== "partners" && table !== "doctors") {
    return NextResponse.json({ revalidated: false, reason: "ignored table" });
  }

  // Detail pages are invalidated by route pattern: deleting or renaming a row can
  // shift duplicate-name slug suffixes (-2, -3) of other rows.
  clearPartnerSlugCache();
  clearDoctorSlugCache();
  revalidatePath(`/${table}`);
  revalidatePath(`/${table}/[id]`, "page");
  revalidatePath("/sitemap.xml");
  return NextResponse.json({ revalidated: true, table });
}
