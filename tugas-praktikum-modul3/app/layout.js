import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "NCT PLAYLIST — Your Music, Your NCT Universe",
  description: "Jelajahi koleksi album NCT 2020 RESONANCE Pt. 1 dan Pt. 2.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>

        <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-gray-500">NCT PLAYLIST © 2026 — Your Music, Your NCT Universe.</footer>
      </body>
    </html>
  );
}
