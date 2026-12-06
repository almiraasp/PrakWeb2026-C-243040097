import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "PLANTORY | Grow Your Space",
  description: "Discover plants and manage your personal plant collection.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header className="navbar">
          <Link href="/" className="brand">
            <span className="brand-icon">✿</span>
            PLANTORY
          </Link>

          <nav>
            <Link href="/">Beranda</Link>
            <Link href="/eksplorasi">Eksplorasi</Link>
            <Link href="/koleksi">Koleksi Saya</Link>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="footer">
          <p>PLANTORY © 2026 — Grow your space, one leaf at a time.</p>
        </footer>
      </body>
    </html>
  );
}
