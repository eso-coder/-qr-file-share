import "./globals.css";

export const metadata = {
  title: "QR Hujjat — fayllaringiz uchun QR kod",
  description:
    "PDF va rasm fayllaringizni yuklang, har biri uchun doimiy QR kod oling. Skanerlanganda fayl to'g'ridan-to'g'ri ochiladi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
