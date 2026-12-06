import Link from "next/link";
import { daftarPlaylist } from "@/data/playlist";

export default function PlaylistPage() {
  return (
    <div>
      <p className="text-sm font-bold tracking-widest text-emerald-400">JELAJAHI KOLEKSI</p>

      <h1 className="mt-2 text-3xl font-black">Semua Album</h1>

      <p className="mt-3 text-gray-400">Pilih salah satu album untuk melihat informasi dan daftar lagu secara lengkap.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {daftarPlaylist.map((playlist) => (
          <div key={playlist.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-emerald-400/40">
            <img src={playlist.cover} alt={`Sampul ${playlist.judul}`} className="aspect-square w-full rounded-xl object-cover" />

            <div className="mt-5">
              <p className="text-xs font-bold tracking-widest text-emerald-400">
                {playlist.artis} · {playlist.tahun}
              </p>

              <h2 className="mt-2 text-2xl font-bold">{playlist.judul}</h2>

              <p className="mt-3 text-sm leading-relaxed text-gray-400">{playlist.deskripsi}</p>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-sm text-gray-400">{playlist.jumlahLagu} lagu</span>

                <Link href={`/playlist/${playlist.id}`} className="rounded-full bg-emerald-400 px-4 py-2 text-xs font-bold text-[#07110d] hover:bg-emerald-300">
                  Lihat Album →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
