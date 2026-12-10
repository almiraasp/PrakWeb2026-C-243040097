import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PetStay | Pet Boarding Management",
  description: "Aplikasi pengelolaan pemesanan penitipan kucing dan anjing.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
