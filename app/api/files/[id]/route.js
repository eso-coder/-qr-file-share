import { put, del, list } from "@vercel/blob";

const INDEX_PATH = "data/index.json";

// Index faylini (barcha yuklangan fayllar ro'yxati) Vercel Blob'dan o'qiydi
export async function getIndex() {
  const { blobs } = await list({ prefix: INDEX_PATH, limit: 1 });
  if (!blobs || blobs.length === 0) return [];
  try {
    const res = await fetch(blobs[0].url, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Index faylini qayta yozadi
async function saveIndex(records) {
  await put(INDEX_PATH, JSON.stringify(records, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

function genId() {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  ).toUpperCase();
}

// Yangi fayl qo'shish
export async function addFile({ buffer, filename, contentType, title }) {
  const id = genId();
  const pathname = `files/${id}/${filename}`;
  const blob = await put(pathname, buffer, {
    access: "public",
    contentType: contentType || "application/octet-stream",
    addRandomSuffix: false,
    allowOverwrite: true,
  });

  const record = {
    id,
    title: title || filename,
    filename,
    contentType: contentType || "application/octet-stream",
    size: buffer.length,
    url: blob.url,
    pathname: blob.pathname,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const records = await getIndex();
  records.unshift(record);
  await saveIndex(records);
  return record;
}

// Bitta faylni id bo'yicha topish
export async function getFile(id) {
  const records = await getIndex();
  return records.find((r) => r.id === id) || null;
}

// Fayl nomini (title) yangilash
export async function renameFile(id, newTitle) {
  const records = await getIndex();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  records[idx].title = newTitle;
  records[idx].updatedAt = new Date().toISOString();
  await saveIndex(records);
  return records[idx];
}

// Faylni yangi fayl bilan almashtirish (QR va id o'zgarmaydi)
export async function replaceFile(id, { buffer, filename, contentType }) {
  const records = await getIndex();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  // eski blobni o'chirish
  try {
    await del(records[idx].url);
  } catch {
    // e'tiborsiz qoldiramiz, eski blob topilmasligi mumkin
  }

  const pathname = `files/${id}/${filename}`;
  const blob = await put(pathname, buffer, {
    access: "public",
    contentType: contentType || "application/octet-stream",
    addRandomSuffix: false,
    allowOverwrite: true,
  });

  records[idx] = {
    ...records[idx],
    filename,
    contentType: contentType || "application/octet-stream",
    size: buffer.length,
    url: blob.url,
    pathname: blob.pathname,
    updatedAt: new Date().toISOString(),
  };
  await saveIndex(records);
  return records[idx];
}

// Faylni butunlay o'chirish
export async function deleteFile(id) {
  const records = await getIndex();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return false;

  try {
    await del(records[idx].url);
  } catch {
    // e'tiborsiz qoldiramiz
  }

  records.splice(idx, 1);
  await saveIndex(records);
  return true;
}

// Barcha fayllar ro'yxati (dashboard uchun)
export async function listFiles() {
  const records = await getIndex();
  return records.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}
