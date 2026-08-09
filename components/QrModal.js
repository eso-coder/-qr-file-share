"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function QrModal({ file, onClose }) {
  const [dataUrl, setDataUrl] = useState("");
  const [viewUrl, setViewUrl] = useState("");

  useEffect(() => {
    const url = `${window.location.origin}/f/${file.id}`;
    setViewUrl(url);
    QRCode.toDataURL(url, {
      width: 480,
      margin: 1,
      color: { dark: "#10151a", light: "#f6f1e7" },
    }).then(setDataUrl);
  }, [file.id]);

  function downloadQr() {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `qr-${file.title.replace(/[^a-z0-9]+/gi, "-")}.png`;
    a.click();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Yopish">
          ×
        </button>
        {dataUrl && <img src={dataUrl} alt={`QR: ${file.title}`} />}
        <h3>{file.title}</h3>
        <div className="modal-url">{viewUrl}</div>
        <div className="modal-actions">
          <button className="btn primary small" onClick={downloadQr}>
            QR yuklab olish
          </button>
          <a
            className="btn ghost small"
            href={viewUrl}
            target="_blank"
            rel="noreferrer"
          >
            Havolani ochish
          </a>
        </div>
      </div>
    </div>
  );
}
