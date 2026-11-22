import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TabNews — Em Construção",
  description: "Estamos reconstruindo o TabNews.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
