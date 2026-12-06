import Link from "next/link";

export default async function HalamanEksplorasi() {
  const res = await fetch("https://api.inaturalist.org/v1/observations?iconic_taxa=Plantae&photos=true&per_page=12", { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Gagal mengambil data tanaman dari iNaturalist.");
  }

  const hasil = await res.json();
  const daftarTanaman = hasil.results || [];

  return (
    <section className="container">
      <div className="section-title">
        <span className="eyebrow">Discover nature</span>
        <h1>Plant Exploration</h1>
        <p>Temukan berbagai tanaman dari hasil observasi komunitas iNaturalist.</p>
      </div>

      <div className="plant-grid">
        {daftarTanaman.map((item) => {
          const nama = item.taxon?.preferred_common_name || item.taxon?.name || "Unknown Plant";

          const foto = item.photos?.[0]?.url?.replace("square", "medium");

          return (
            <article className="plant-card" key={item.id}>
              {foto ? <img src={foto} alt={nama} className="plant-image" /> : <div className="plant-symbol">🌱</div>}

              <h3>{nama}</h3>
              <p>Nama ilmiah: {item.taxon?.name || "Tidak tersedia"}</p>
              <p>Lokasi observasi: {item.place_guess || "Tidak diketahui"}</p>

              <Link href={`/eksplorasi/${item.id}`} className="button">
                Lihat Detail
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
