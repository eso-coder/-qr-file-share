"use client";

import { useRef, useState } from "react";

export default function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  function pickFile(f) {
    if (!f) return;
    setFile(f);
    setError("");
    if (!title) setTitle(f.name.replace(/\.[^/.]+$/, ""));
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    const f = e.dataTransfer.files?.[0];
    pickFile(f);
  }

  async function handleUpload() {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("title", title || file.name);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Xatolik");
      onUploaded(data.file);
      setFile(null);
      setTitle("");
      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div
        className={"dropzone" + (dragActive ? " active" : "")}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,application/pdf,image/*"
          onChange={(e) => pickFile(e.target.files?.[0])}
        />
        <svg
          className="dropzone-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M12 3v12m0-12 4 4m-4-4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3>Faylni shu yerga tashlang</h3>
        <p>yoki bosib tanlang — PDF, PNG, JPG, WEBP</p>
        {file && (
          <div className="picked-file">
            {file.name} · {(file.size / 1024).toFixed(0)} KB
          </div>
        )}
      </div>

      {file && (
        <div className="field">
          <label>Fayl nomi (ixtiyoriy)</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Masalan: Fitosanitariya sertifikati №123"
          />
        </div>
      )}

      <div className="upload-actions">
        <button
          className="btn primary"
          disabled={!file || busy}
          onClick={handleUpload}
        >
          {busy ? "Yuklanmoqda…" : "Yuklash va QR yaratish"}
        </button>
      </div>

      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}
