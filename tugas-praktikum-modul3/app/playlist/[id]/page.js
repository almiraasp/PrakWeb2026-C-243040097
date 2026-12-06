import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarPlaylist } from "@/data/playlist";
import TombolSimpan from "@/components/TombolSimpan";

export function generateStaticParams() {
  return daftarPlaylist.map((playlist) => ({
    id: playlist.id,
  }));
}

export default async function DetailPlaylistPage({ params }) {
  const { id } = await params;

  const playlist = daftarPlaylist.find((item) => item.id === id);

  if (!playlist) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <Link href="/playlist" className="inline-block text-sm font-semibold text-emerald-400 hover:text-emerald-300">
        ← Kembali ke Daftar Album
      </Link>

      <article className="grid gap-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:grid-cols-[280px_1fr] sm:p-8">
        <img src={playlist.cover} alt={`Sampul ${playlist.judul}`} className="aspect-square w-full rounded-xl object-cover" />

        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold tracking-widest text-emerald-400">
            {playlist.artis} · {playlist.tahun}
          </p>

          <h1 className="mt-3 text-4xl font-black">{playlist.judul}</h1>

          <p className="mt-4 leading-relaxed text-gray-400">{playlist.deskripsi}</p>

          <p className="mt-5 text-sm text-gray-300">{playlist.jumlahLagu} lagu</p>

          <div className="mt-6">
            <TombolSimpan judulPlaylist={playlist.judul} />
          </div>
        </div>
      </article>

      <section>
        <h2 className="mb-5 text-2xl font-bold">Daftar Lagu</h2>

        <div className="overflow-hidden rounded-2xl border border-white/10">
          {playlist.lagu.map((lagu, index) => (
            <div key={`${index}-${lagu.judul}`} className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 last:border-b-0 hover:bg-white/[0.04]">
              <div className="flex min-w-0 items-center gap-4">
                <span className="text-sm text-gray-500">{String(index + 1).padStart(2, "0")}</span>

                <span className="truncate font-medium">{lagu.judul}</span>
              </div>

              <span className="shrink-0 text-xs text-emerald-400">{lagu.unit}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
