import Link from "next/link";
import { daftarPlaylist } from "@/data/playlist";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-950 via-[#10251a] to-[#07110d] px-8 py-16 sm:px-14 sm:py-24">
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative max-w-2xl">
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold tracking-widest text-emerald-300">NCT 2020 · THE SECOND FULL ALBUM</span>

          <h1 className="mt-7 text-5xl font-black leading-tight sm:text-7xl">
            WELCOME TO
            <br />
            <span className="text-emerald-400">THE NEO</span>
            <br />
            WORLD
          </h1>

          <p className="mt-6 max-w-lg leading-relaxed text-gray-300">Jelajahi dunia musik NCT 2020 melalui RESONANCE Pt. 1 dan Pt. 2. Temukan informasi album dan daftar lagu favoritmu dalam satu tempat.</p>

          <Link href="/playlist" className="mt-8 inline-block rounded-full bg-emerald-400 px-7 py-3 font-bold text-[#07110d] transition hover:bg-emerald-300">
            Jelajahi Album →
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-widest text-emerald-400">TEMUKAN ALBUM</p>
            <h2 className="mt-2 text-3xl font-bold">Koleksi NCT 2020</h2>
          </div>

          <Link href="/playlist" className="text-sm font-semibold text-emerald-400 hover:text-emerald-300">
            Lihat Semua →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {daftarPlaylist.map((playlist) => (
            <Link key={playlist.id} href={`/playlist/${playlist.id}`} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-white/[0.07]">
              <img src={playlist.cover} alt={`Sampul ${playlist.judul}`} className="aspect-square w-full rounded-xl object-cover" />

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-widest text-emerald-400">
                  {playlist.artis} · {playlist.tahun}
                </p>

                <h3 className="mt-2 text-2xl font-bold group-hover:text-emerald-400">{playlist.judul}</h3>

                <p className="mt-2 text-sm text-gray-400">{playlist.jumlahLagu} lagu</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
