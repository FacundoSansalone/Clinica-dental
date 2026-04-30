import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Odontología Integral Dra. Mariana Brum",
  description:
    "Atención odontológica integral, cercana y profesional. Limpieza dental, implantes, alineadores invisibles y más. Agendá tu consulta.",
  keywords: "odontología, dentista, implantes, alineadores, limpieza dental, Dra. Mariana Brum",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${nunito.className} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}