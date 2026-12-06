import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-16 text-center">
      <p className="text-7xl font-black text-emerald-400">404</p>

      <h1 className="mt-5 text-2xl font-bold">Album Tidak Ditemukan</h1>

      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-400">Maaf, album yang kamu cari tidak tersedia dalam koleksi NCT 2020.</p>

      <Link href="/playlist" className="mt-7 inline-block rounded-full bg-emerald-400 px-6 py-3 font-bold text-[#07110d] hover:bg-emerald-300">
        Kembali ke Daftar Album
      </Link>
    </div>
  );
}
