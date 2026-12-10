import { prisma } from "@/lib/prisma";
import { createReservation, deleteReservation, updateReservation, updateReservationStatus } from "./actions";

type PageProps = {
  searchParams: Promise<{ q?: string }>;
};

const money = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const dateInput = (date: Date) => date.toISOString().slice(0, 10);
const dateLabel = (date: Date) => new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(date);

const rates: Record<string, Record<string, number>> = {
  "Regular Boarding": { Kucing: 35000, Anjing: 50000 },
  "Premium Boarding": { Kucing: 50000, Anjing: 70000 },
  Daycare: { Kucing: 25000, Anjing: 35000 },
};

function ReservationFields({ reservation }: { reservation?: any }) {
  return (
    <>
      <label>
        Nama pemilik
        <input name="ownerName" required defaultValue={reservation?.ownerName} placeholder="Contoh: Almira" />
      </label>
      <label>
        Nomor telepon
        <input name="phone" required defaultValue={reservation?.phone} placeholder="08xxxxxxxxxx" />
      </label>
      <label>
        Nama hewan
        <input name="petName" required defaultValue={reservation?.petName} placeholder="Contoh: Mochi" />
      </label>
      <label>
        Jenis hewan
        <select name="petType" defaultValue={reservation?.petType ?? "Kucing"}>
          <option>Kucing</option>
          <option>Anjing</option>
        </select>
      </label>
      <label>
        Ras hewan
        <input name="petBreed" required defaultValue={reservation?.petBreed} placeholder="Contoh: Persia / Golden Retriever" />
      </label>
      <label>
        Layanan penitipan
        <select name="service" defaultValue={reservation?.service ?? "Regular Boarding"}>
          <option>Regular Boarding</option>
          <option>Premium Boarding</option>
          <option>Daycare</option>
        </select>
      </label>
      <div className="date-grid">
        <label>
          Tanggal masuk
          <input name="checkIn" type="date" required defaultValue={reservation ? dateInput(reservation.checkIn) : undefined} />
        </label>
        <label>
          Tanggal keluar
          <input name="checkOut" type="date" required defaultValue={reservation ? dateInput(reservation.checkOut) : undefined} />
        </label>
      </div>
      <label className="check-row">
        <input type="checkbox" name="isPaid" defaultChecked={reservation?.isPaid ?? false} /> Pembayaran sudah lunas
      </label>
    </>
  );
}

export default async function Home({ searchParams }: PageProps) {
  const { q = "" } = await searchParams;
  const keyword = q.trim();

  const reservations = await prisma.reservation.findMany({
    where: keyword
      ? {
          OR: [{ ownerName: { contains: keyword, mode: "insensitive" } }, { petName: { contains: keyword, mode: "insensitive" } }, { phone: { contains: keyword, mode: "insensitive" } }],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });

  const all = await prisma.reservation.findMany({ select: { status: true } });
  const total = all.length;
  const boarding = all.filter((item) => item.status === "Sedang Dititipkan").length;
  const waiting = all.filter((item) => item.status === "Menunggu").length;
  const finished = all.filter((item) => item.status === "Selesai").length;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/">
          🐾 PetStay
        </a>
        <span className="admin-pill">ADMIN PANEL</span>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">PET BOARDING MANAGEMENT</p>
          <h1>
            Every pet deserves
            <br />
            <span>a cozy stay.</span>
          </h1>
          <p className="hero-copy">Kelola reservasi penitipan kucing dan anjing dengan lebih mudah.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          🐶<span>🐱</span>
        </div>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Total Reservasi</span>
          <strong>{total}</strong>
          <small>Semua pemesanan</small>
        </article>
        <article className="stat-card">
          <span>Menunggu</span>
          <strong>{waiting}</strong>
          <small>Menanti konfirmasi</small>
        </article>
        <article className="stat-card">
          <span>Sedang Dititipkan</span>
          <strong>{boarding}</strong>
          <small>Hewan berada di PetStay</small>
        </article>
        <article className="stat-card">
          <span>Selesai</span>
          <strong>{finished}</strong>
          <small>Penitipan selesai</small>
        </article>
      </section>

      <section className="content-grid">
        <aside className="panel form-panel">
          <p className="eyebrow">NEW BOOKING</p>
          <h2>Tambah Reservasi</h2>
          <p className="muted">Masukkan informasi pemilik dan hewan peliharaan.</p>
          <form action={createReservation} className="booking-form">
            <ReservationFields />
            <div className="price-note">
              <strong>Biaya dihitung otomatis</strong>
              <span>Harga per hari × durasi penitipan. Tarif mengikuti jenis hewan dan layanan.</span>
            </div>
            <button className="primary-button" type="submit">
              + Simpan Reservasi
            </button>
          </form>
        </aside>

        <section className="list-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PET BOOKINGS</p>
              <h2>Daftar Reservasi</h2>
            </div>
            <span className="count-pill">{reservations.length} data</span>
          </div>

          <form className="search-form" action="/" method="get">
            <input name="q" defaultValue={keyword} placeholder="Cari nama pemilik, hewan, atau telepon..." />
            <button type="submit">Cari</button>
            {keyword && <a href="/">Reset</a>}
          </form>

          {reservations.length === 0 ? (
            <div className="empty-state">
              <div>🐾</div>
              <h3>{keyword ? "Reservasi tidak ditemukan" : "Belum ada reservasi"}</h3>
              <p>{keyword ? "Coba kata kunci yang berbeda." : "Tambahkan reservasi pertama melalui formulir."}</p>
            </div>
          ) : (
            <div className="reservation-list">
              {reservations.map((r) => (
                <article className="reservation-card" key={r.id}>
                  <div className="pet-avatar">{r.petType === "Kucing" ? "🐱" : "🐶"}</div>
                  <div className="reservation-main">
                    <div className="card-title-row">
                      <div>
                        <h3>{r.petName}</h3>
                        <p>
                          {r.ownerName} · {r.petType} · {r.petBreed}
                        </p>
                      </div>
                      <span className={`status status-${r.status.replaceAll(" ", "-").toLowerCase()}`}>{r.status}</span>
                    </div>
                    <div className="detail-grid">
                      <span>☎ {r.phone}</span>
                      <span>✦ {r.service}</span>
                      <span>Masuk: {dateLabel(r.checkIn)}</span>
                      <span>Keluar: {dateLabel(r.checkOut)}</span>
                    </div>
                    <div className="price-row">
                      <strong>{money(r.totalPrice)}</strong>
                      <span className={r.isPaid ? "paid" : "unpaid"}>{r.isPaid ? "Lunas" : "Belum lunas"}</span>
                    </div>

                    <details className="edit-details">
                      <summary>Edit reservasi</summary>
                      <form action={updateReservation} className="booking-form compact-form">
                        <input type="hidden" name="id" value={r.id} />
                        <ReservationFields reservation={r} />
                        <button className="primary-button" type="submit">
                          Simpan Perubahan
                        </button>
                      </form>
                    </details>
                    <div className="card-actions">
                      <form action={updateReservationStatus}>
                        <input type="hidden" name="id" value={r.id} />
                        <select name="status" defaultValue={r.status} aria-label="Ubah status">
                          <option>Menunggu</option>
                          <option>Sedang Dititipkan</option>
                          <option>Selesai</option>
                          <option>Dibatalkan</option>
                        </select>
                        <button className="secondary-button" type="submit">
                          Ubah Status
                        </button>
                      </form>
                      <form action={deleteReservation}>
                        <input type="hidden" name="id" value={r.id} />
                        <button className="delete-button" type="submit">
                          Hapus
                        </button>
                      </form>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
          <p className="rate-footnote">Tarif per hari: Regular (kucing Rp35.000, anjing Rp50.000), Premium (kucing Rp50.000, anjing Rp70.000), Daycare (kucing Rp25.000, anjing Rp35.000).</p>
        </section>
      </section>
      <footer className="footer">PetStay © 2026 · A cozy stay for your furry friends 🐾</footer>
    </main>
  );
}
