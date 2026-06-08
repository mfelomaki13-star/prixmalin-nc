import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "PrixMalin NC — Comparez les prix en Nouvelle-Calédonie",
  description:
    "Comparez les prix des courses dans tous les supermarchés de Nouvelle-Calédonie. Économisez intelligemment avec PrixMalin NC.",
  keywords: "prix, courses, supermarché, Nouvelle-Calédonie, comparateur",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-white text-gray-900 antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
