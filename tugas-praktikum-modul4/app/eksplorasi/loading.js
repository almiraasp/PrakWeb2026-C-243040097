export default function LoadingEksplorasi() {
  return (
    <section className="container">
      <p className="eyebrow">Please wait</p>
      <h2>Sedang menjelajahi dunia tanaman...</h2>
      <div className="plant-grid">
        {[1, 2, 3, 4].map((item) => (
          <div className="plant-card" key={item}>
            <div className="plant-symbol">🌿</div>
            <p>Memuat informasi tanaman...</p>
          </div>
        ))}
      </div>
    </section>
  );
}
