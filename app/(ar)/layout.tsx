import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "NEXA AI — Your AI Workforce",
  description:
    "NEXA AI builds and runs AI services: documents, data and automation. Phase 1 foundation site.",
};

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-ink text-[#E8ECF6] antialiased">{children}</body>
    </html>
  );
}
