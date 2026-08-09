import { NextResponse } from "next/server";
import { getFile, renameFile, replaceFile, deleteFile } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request, { params }) {
  const file = await getFile(params.id);
  if (!file) {
    return NextResponse.json({ error: "Topilmadi" }, { status: 404 });
  }
  return NextResponse.json({ file });
}

export async function PUT(request, { params }) {
  try {
    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      // fayl almashtirish
      const formData = await request.formData();
      const file = formData.get("file");
      if (!file || typeof file === "string") {
        return NextResponse.json(
          { error: "Fayl topilmadi" },
          { status: 400 }
        );
      }
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const updated = await replaceFile(params.id, {
        buffer,
        filename: file.name,
        contentType: file.type,
      });
      if (!updated) {
        return NextResponse.json({ error: "Topilmadi" }, { status: 404 });
      }
      return NextResponse.json({ ok: true, file: updated });
    } else {
      // nomini o'zgartirish
      const body = await request.json();
      const updated = await renameFile(params.id, body.title);
      if (!updated) {
        return NextResponse.json({ error: "Topilmadi" }, { status: 404 });
      }
      return NextResponse.json({ ok: true, file: updated });
    }
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Xatolik: " + err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const ok = await deleteFile(params.id);
  if (!ok) {
    return NextResponse.json({ error: "Topilmadi" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
