import { NextResponse } from "next/server";
import { listFiles } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const files = await listFiles();
  return NextResponse.json({ files });
}
