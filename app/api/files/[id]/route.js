import { getFile } from "@/lib/store";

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