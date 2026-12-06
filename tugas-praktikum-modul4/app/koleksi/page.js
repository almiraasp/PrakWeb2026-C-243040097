import KoleksiTanamanClient from "../components/KoleksiTanamanClient";

export default function HalamanKoleksi() {
  return (
    <section className="container">
      <div className="section-title">
        <span className="eyebrow">Your personal garden</span>
        <h1>My Plant Collection</h1>
        <p>Kelola tanaman kesayanganmu dan catat kebutuhan perawatannya di sini.</p>
      </div>

      <KoleksiTanamanClient />
    </section>
  );
}
