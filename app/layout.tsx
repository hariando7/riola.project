import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Links",
  description: "Simple & Elegant Linktree",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {children}
      </body>
    </html>
  );
}
