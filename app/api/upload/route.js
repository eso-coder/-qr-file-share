import { NextResponse } from "next/server";
import { addFile } from "@/lib/store";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const title = formData.get("title");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "Fayl topilmadi" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const record = await addFile({
      buffer,
      filename: file.name,
      contentType: file.type,
      title: title || file.name,
    });

    return NextResponse.json({ ok: true, file: record });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Yuklashda xatolik yuz berdi: " + err.message },
      { status: 500 }
    );
  }
}
