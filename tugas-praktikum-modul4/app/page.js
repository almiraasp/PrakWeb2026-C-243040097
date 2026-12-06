import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="eyebrow">Welcome to PLANTORY</span>
        <h1>Bring a little green into your everyday life.</h1>
        <p>Temukan berbagai tanaman, kenali keunikannya, dan rawat koleksi tanamanmu dalam satu tempat.</p>

        <Link href="/eksplorasi" className="button">
          Explore Plants →
        </Link>
      </section>

      <section className="container">
        <div className="section-title">
          <span className="eyebrow">Your little green corner</span>
          <h2>Grow your space, one leaf at a time.</h2>
          <p>PLANTORY membantu kamu menemukan inspirasi tanaman dan mengelola koleksi tanaman pribadi.</p>
        </div>

        <div className="plant-grid">
          <article className="plant-card">
            <div className="plant-symbol">🌿</div>
            <h3>Plant Discovery</h3>
            <p>Jelajahi berbagai tanaman melalui data dari API publik.</p>
            <Link href="/eksplorasi" className="button">
              Explore
            </Link>
          </article>

          <article className="plant-card">
            <div className="plant-symbol">🪴</div>
            <h3>My Collection</h3>
            <p>Catat dan kelola tanaman yang kamu miliki.</p>
            <Link href="/koleksi" className="button">
              My Collection
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
