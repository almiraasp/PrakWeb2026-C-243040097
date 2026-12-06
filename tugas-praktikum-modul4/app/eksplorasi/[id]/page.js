import Link from "next/link";
import { notFound } from "next/navigation";

export default async function DetailEksplorasi({ params }) {
  const { id } = await params;

  const res = await fetch(`https://api.inaturalist.org/v1/observations/${id}`, { cache: "no-store" });

  if (!res.ok) {
    if (res.status === 404) {
      notFound();
    }

    throw new Error("Gagal mengambil detail tanaman.");
  }

  const hasil = await res.json();

  // Mengambil data observasi pertama dari array results
  const item = hasil.results?.[0];

  if (!item || !item.taxon) {
    notFound();
  }

  const nama = item.taxon.preferred_common_name || item.taxon.name;

  const foto = item.photos?.[0]?.url?.replace("square", "large");

  return (
    <section className="container">
      <Link href="/eksplorasi" className="eyebrow">
        ← Kembali ke Eksplorasi
      </Link>

      <div className="detail-layout" style={{ marginTop: 25 }}>
        {foto ? <img src={foto} alt={nama} className="detail-image" /> : <div className="plant-symbol">🌿</div>}

        <div>
          <span className="eyebrow">Plant Details</span>

          <h1 style={{ fontFamily: "Georgia, serif", fontSize: 38 }}>{nama}</h1>

          <p>
            <strong>Nama ilmiah:</strong> {item.taxon.name}
          </p>

          <p>
            <strong>Lokasi observasi:</strong> {item.place_guess || "Tidak diketahui"}
          </p>

          <p>
            <strong>Pengamat:</strong> {item.user?.login || "Tidak diketahui"}
          </p>

          <p>
            <strong>Tanggal observasi:</strong> {item.observed_on || "Tidak tersedia"}
          </p>

          <p>Informasi ini berasal dari observasi komunitas iNaturalist, bukan jadwal perawatan tanaman.</p>
        </div>
      </div>
    </section>
  );
}
