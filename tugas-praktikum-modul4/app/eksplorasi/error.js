"use client";

export default function ErrorEksplorasi({ error, reset }) {
  return (
    <section className="container">
      <div className="form-card">
        <h2>Oops, tanaman belum bisa dimuat!</h2>
        <p>{error.message}</p>

        <button className="button" onClick={() => reset()}>
          Coba Lagi
        </button>
      </div>
    </section>
  );
}
