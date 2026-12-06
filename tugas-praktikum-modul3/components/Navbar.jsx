"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const daftarLink = [
  { href: "/", label: "Beranda" },
  { href: "/playlist", label: "Daftar Album" },
  { href: "/tentang", label: "Tentang Kami" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07110d]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-black tracking-wider text-white">
          NCT <span className="text-emerald-400">PLAYLIST.</span>
        </Link>

        <ul className="flex items-center gap-2">
          {daftarLink.map((item) => {
            const aktif = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link href={item.href} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${aktif ? "bg-emerald-400 text-[#07110d]" : "text-gray-300 hover:bg-white/10 hover:text-white"}`}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
