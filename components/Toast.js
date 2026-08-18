"use client";

import { useEffect, useState } from "react";

export default function Toast({ toast }) {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    if (!toast) return;
    setCurrent(toast);
    setVisible(true);
    const hideTimer = setTimeout(() => setVisible(false), 2600);
    return () => clearTimeout(hideTimer);
  }, [toast]);

  if (!current) return null;

  const isError = current.type === "error";

  return (
    <div
      role="status"
      style={{
        position: "fixed",
        top: visible ? 20 : -80,
        left: "50%",
        transform: "translateX(-50%)",
        transition: "top 0.35s cubic-bezier(0.34, 1.2, 0.64, 1)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 20px",
        borderRadius: 980,
        background: "rgba(29, 29, 31, 0.9)",
        backdropFilter: "blur(20px) saturate(160%)",
        WebkitBackdropFilter: "blur(20px) saturate(160%)",
        color: "#fff",
        fontFamily: "var(--font-body)",
        fontSize: 13.5,
        fontWeight: 500,
        boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        maxWidth: "90vw",
      }}
    >
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isError ? "var(--red)" : "var(--blue)",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ width: 11, height: 11 }}
        >
          {isError ? (
            <path d="M18 6L6 18M6 6l12 12" />
          ) : (
            <path d="M20 6L9 17l-5-5" />
          )}
        </svg>
      </span>
      {current.message}
    </div>
  );
}