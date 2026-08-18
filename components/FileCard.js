"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

function fmtSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default function FileCard({ file, onOpenQr, onChanged, onDeleted, onError }) {
  const [thumb, setThumb] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [title, setTitle] = useState(file.title);
  const [busy, setBusy] = useState(false);
  const replaceInputRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}/f/${file.id}`;
    QRCode.toDataURL(url, {
      width: 128,
      margin: 0,
      color: { dark: "#10151a", light: "#ffffff" },
    }).then(setThumb);
  }, [file.id]);

  async function saveRename() {
    if (!title.trim() || title === file.title) {
      setRenaming(false);
      setTitle(file.title);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`/api/files/${file.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        onChanged(data.file, "rename");
      } else {
        onError?.(data.error || "Nomini o'zgartirib bo'lmadi");
      }
    } catch {
      onError?.("Nomini o'zgartirib bo'lmadi");
    } finally {
      setBusy(false);
      setRenaming(false);
    }
  }

  async function handleReplace(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", f);
      const res = await fetch(`/api/files/${file.id}`, {
        method: "PUT",
        body: fd,
      });
      const data = await res.json();
      if (res.ok) {
        onChanged(data.file, "replace");
      } else {
        onError?.(data.error || "Faylni almashtirib bo'lmadi");
      }
    } catch {
      onError?.("Faylni almashtirib bo'lmadi");
    } finally {
      setBusy(false);
      if (replaceInputRef.current) replaceInputRef.current.value = "";
    }
  }

  async function handleDelete() {
    if (!confirm(`"${file.title}" faylini butunlay o'chirmoqchimisiz?`)) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/files/${file.id}`, { method: "DELETE" });
      if (res.ok) {
        onDeleted(file.id);
      } else {
        const data = await res.json().catch(() => ({}));
        onError?.(data.error || "Faylni o'chirib bo'lmadi");
      }
    } catch {
      onError?.("Faylni o'chirib bo'lmadi");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="file-card">
      <div className="file-qr" onClick={() => onOpenQr(file)} title="QR kodni kattalashtirish">
        {thumb && <img src={thumb} alt="QR" />}
      </div>

      <div className="file-info">
        {renaming ? (
          <div className="rename-row">
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveRename()}
            />
            <button className="btn small" onClick={saveRename} disabled={busy}>
              Saqlash
            </button>
          </div>
        ) : (
          <>
            <p className="file-title">{file.title}</p>
            <div className="file-meta">
              <span>{file.filename}</span>
              <span>{fmtSize(file.size)}</span>
              <span>{new Date(file.createdAt).toLocaleDateString("uz-UZ")}</span>
            </div>
          </>
        )}
      </div>

      {!renaming && (
        <div className="file-actions">
          <button className="btn small" onClick={() => onOpenQr(file)}>
            QR
          </button>
          <button className="btn small" onClick={() => setRenaming(true)} disabled={busy}>
            Nomini o'zgartirish
          </button>
          <button
            className="btn small"
            onClick={() => replaceInputRef.current?.click()}
            disabled={busy}
          >
            Faylni almashtirish
          </button>
          <input
            ref={replaceInputRef}
            type="file"
            style={{ display: "none" }}
            accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,application/pdf,image/*"
            onChange={handleReplace}
          />
          <button className="btn small danger" onClick={handleDelete} disabled={busy}>
            O'chirish
          </button>
        </div>
      )}
    </div>
  );
}