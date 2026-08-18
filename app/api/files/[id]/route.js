import { getFile, renameFile, replaceFile, deleteFile } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const file = await getFile(params.id);

  if (!file) {
    return new Response("Fayl topilmadi", { status: 404 });
  }

  const upstream = await fetch(file.url);

  if (!upstream.ok || !upstream.body) {
    return new Response("Faylni olishda xatolik", { status: 502 });
  }

  return new Response(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": file.contentType || "application/octet-stream",
      "Content-Disposition": `inline; filename="${encodeURIComponent(
        file.filename || file.title
      )}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export async function PUT(request, { params }) {
  const file = await getFile(params.id);
  if (!file) {
    return Response.json({ error: "Fayl topilmadi" }, { status: 404 });
  }

  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const { title } = await request.json();
    if (!title || !title.trim()) {
      return Response.json({ error: "Nom bo'sh bo'lishi mumkin emas" }, { status: 400 });
    }
    const updated = await renameFile(params.id, title.trim());
    return Response.json({ file: updated });
  }

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const uploaded = formData.get("file");
    if (!uploaded) {
      return Response.json({ error: "Fayl topilmadi" }, { status: 400 });
    }
    const buffer = Buffer.from(await uploaded.arrayBuffer());
    const updated = await replaceFile(params.id, {
      buffer,
      filename: uploaded.name,
      contentType: uploaded.type,
    });
    return Response.json({ file: updated });
  }

  return Response.json({ error: "Noto'g'ri so'rov turi" }, { status: 400 });
}

export async function DELETE(request, { params }) {
  const file = await getFile(params.id);
  if (!file) {
    return Response.json({ error: "Fayl topilmadi" }, { status: 404 });
  }
  await deleteFile(params.id);
  return Response.json({ ok: true });
}