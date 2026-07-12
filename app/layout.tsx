import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cirus - Experiencia Real",
  description: "Seccion exportada de Cirus para editar en V0.app"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
