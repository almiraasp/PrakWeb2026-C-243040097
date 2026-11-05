function RingkasanSaldo(props) {
  // 1. Menghitung total pemasukan
  const pemasukan = props.transaksi.filter((item) => item.jenis === "pemasukan").reduce((total, item) => total + Number(item.nominal), 0);

  // 2. Menghitung total pengeluaran
  const pengeluaran = props.transaksi.filter((item) => item.jenis === "pengeluaran").reduce((total, item) => total + Number(item.nominal), 0);

  // 3. Menghitung saldo akhir
  const saldo = pemasukan - pengeluaran;

  // 4. Mengubah angka menjadi format Rupiah
  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);

  return (
    <section className="ringkasan-keuangan">
      <div className="saldo-card saldo-utama">
        <p>Total Saldo</p>
        <h2>{formatRupiah(saldo)}</h2>
      </div>

      <div className="saldo-card saldo-masuk">
        <p>Total Pemasukan</p>
        <h3>{formatRupiah(pemasukan)}</h3>
      </div>

      <div className="saldo-card saldo-keluar">
        <p>Total Pengeluaran</p>
        <h3>{formatRupiah(pengeluaran)}</h3>
      </div>
    </section>
  );
}

export default RingkasanSaldo;
