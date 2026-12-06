import Link from "next/link";

export default function TentangPage() {
  return (
    <div className="space-y-10">
      <section>
        <p className="text-sm font-bold tracking-widest text-emerald-400">TENTANG WEBSITE</p>

        <h1 className="mt-3 text-4xl font-black">Tentang NCT PLAYLIST</h1>

        <p className="mt-5 max-w-3xl leading-relaxed text-gray-400">
          NCT PLAYLIST merupakan website katalog musik yang berfokus pada album NCT 2020, yaitu RESONANCE Pt. 1 dan Pt. 2. Website ini menyajikan informasi album dan daftar lagu dalam satu tempat dengan tampilan yang sederhana dan mudah
          digunakan.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
          <h2 className="text-xl font-bold text-emerald-400">Koleksi Kami</h2>

          <p className="mt-3 leading-relaxed text-gray-400">Jelajahi dua bagian album NCT 2020 yang dirilis pada tahun 2020, lengkap dengan informasi dan daftar lagu masing-masing album.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
          <h2 className="text-xl font-bold text-emerald-400">Tujuan Website</h2>

          <p className="mt-3 leading-relaxed text-gray-400">Menyediakan tempat untuk mengenal koleksi album RESONANCE dengan informasi yang tersusun rapi dan tampilan yang nyaman digunakan.</p>
        </div>
      </section>

      <Link href="/playlist" className="inline-block rounded-full bg-emerald-400 px-6 py-3 font-bold text-[#07110d] hover:bg-emerald-300">
        Jelajahi Koleksi →
      </Link>
    </div>
  );
}
