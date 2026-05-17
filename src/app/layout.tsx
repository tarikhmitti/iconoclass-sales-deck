import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iconoclass Sales Deck",
  description: "Plateforme de révision interactive pour fiches de vente.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className="h-full antialiased"
    >
      <body className="min-h-full bg-[#f5f2eb]">{children}</body>
    </html>
  );
}
