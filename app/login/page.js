"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Xatolik yuz berdi");
      return;
    }

    const next = searchParams.get("next") || "/";
    router.replace(next);
    router.refresh();
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg)",
        padding: 20,
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "var(--surface)",
          border: "1px solid var(--line)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-lg)",
          padding: 36,
          maxWidth: 340,
          width: "100%",
          textAlign: "center",
        }}
      >
        <div
          className="hero-mark"
          style={{ margin: "0 auto 20px" }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="4" y="10" width="16" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
        </div>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            fontSize: 20,
            margin: "0 0 6px",
            color: "var(--ink)",
          }}
        >
          Kirish talab qilinadi
        </h1>
        <p
          style={{
            color: "var(--ink-dim)",
            fontSize: 13.5,
            margin: "0 0 22px",
          }}
        >
          Boshqaruv panelidan foydalanish uchun parolni kiriting
        </p>
        <div className="field" style={{ marginTop: 0 }}>
          <input
            type="password"
            autoFocus
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ textAlign: "center" }}
          />
        </div>
        {error && <div className="error-msg">{error}</div>}
        <div className="upload-actions" style={{ marginTop: 20 }}>
          <button
            type="submit"
            className="btn primary"
            disabled={loading || !password}
            style={{ width: "100%" }}
          >
            {loading ? "Tekshirilmoqda..." : "Kirish"}
          </button>
        </div>
      </form>
    </div>
  );
}
