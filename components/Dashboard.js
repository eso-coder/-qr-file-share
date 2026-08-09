"use client";

import { useEffect, useState } from "react";
import UploadForm from "./UploadForm";
import FileCard from "./FileCard";
import QrModal from "./QrModal";

export default function Dashboard() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qrFile, setQrFile] = useState(null);

  useEffect(() => {
    fetch("/api/files")
      .then((r) => r.json())
      .then((d) => setFiles(d.files || []))
      .finally(() => setLoading(false));
  }, []);

  function handleUploaded(file) {
    setFiles((prev) => [file, ...prev]);
    setQrFile(file);
  }

  function handleChanged(file) {
    setFiles((prev) => prev.map((f) => (f.id === file.id ? file : f)));
  }

  function handleDeleted(id) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }

  return (
    <div className="wrap">
      <header className="hero">
        <div>
          <div className="hero-title-row">
            <div className="hero-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <path d="M14 14h3v3h-3zM20 14v3M17 20h3" />
              </svg>
            </div>
            <h1>QR Hujjat</h1>
          </div>
          <p>
            Faylni yuklang — doimiy QR kod olasiz. Skanerlanganda fayl shu
            domen orqali to'g'ridan-to'g'ri ochiladi.
          </p>
        </div>
      </header>

      <UploadForm onUploaded={handleUploaded} />

      <div className="section-head">
        <h2>Yuklangan fayllar</h2>
        <span className="count">{files.length}</span>
      </div>

      {loading ? (
        <div className="empty-state">Yuklanmoqda…</div>
      ) : files.length === 0 ? (
        <div className="empty-state">
          Hozircha fayl yo'q. Yuqoridan birinchi faylni yuklang.
        </div>
      ) : (
        <div className="file-list">
          {files.map((f) => (
            <FileCard
              key={f.id}
              file={f}
              onOpenQr={setQrFile}
              onChanged={handleChanged}
              onDeleted={handleDeleted}
            />
          ))}
        </div>
      )}

      {qrFile && <QrModal file={qrFile} onClose={() => setQrFile(null)} />}
    </div>
  );
}
