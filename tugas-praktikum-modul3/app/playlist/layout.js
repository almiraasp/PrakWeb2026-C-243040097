export default function PlaylistLayout({ children }) {
  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] px-6 py-5">
        <p className="text-sm font-bold tracking-widest text-emerald-400">KOLEKSI NCT 2020</p>

        <p className="mt-2 text-sm leading-relaxed text-gray-300">Temukan album RESONANCE Pt. 1 dan Pt. 2. Bagian ini berisi informasi album dan daftar lagu yang dapat kamu jelajahi.</p>
      </div>

      {children}
    </section>
  );
}
