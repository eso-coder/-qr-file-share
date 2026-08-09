import { getFile } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const file = await getFile(params.id);
  return {
    title: file ? file.title : "Fayl topilmadi",
  };
}

function fmtSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default async function ViewerPage({ params }) {
  const file = await getFile(params.id);

  if (!file) {
    return (
      <div className="viewer-wrap">
        <div className="viewer-404">
          <h1>404 — Fayl topilmadi</h1>
          <p>Bu QR kod ortiga biriktirilgan fayl mavjud emas yoki o'chirilgan.</p>
        </div>
      </div>
    );
  }

  const isImage = file.contentType?.startsWith("image/");
  const isPdf = file.contentType === "application/pdf";

  return (
    <div className="viewer-wrap">
      <header className="viewer-header">
        <span className="viewer-title">{file.title}</span>
        <a className="btn small primary" href={file.url} download={file.filename}>
          Yuklab olish
        </a>
      </header>

      <div className="viewer-body">
        {isImage && <img src={file.url} alt={file.title} />}
        {isPdf && <iframe src={file.url} title={file.title} />}
        {!isImage && !isPdf && (
          <div className="viewer-generic">
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
            </svg>
            <h2>{file.title}</h2>
            <p>
              {file.filename} · {fmtSize(file.size)}
            </p>
            <a className="btn primary" href={file.url} download={file.filename}>
              Faylni yuklab olish
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
