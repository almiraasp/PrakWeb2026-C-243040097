function DaftarTransaksi(props) {
  // 1. Mengubah angka menjadi format Rupiah
  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);

  return (
    <div className="daftar-transaksi">
      {/* 2. Menampilkan pesan jika transaksi kosong */}
      {props.transaksi.length === 0 ? (
        <p className="kosong">Belum ada transaksi. Silakan tambahkan transaksi pertama.</p>
      ) : (
        props.transaksi.map((item) => (
          <div className="transaksi-item" key={item.id}>
            <div>
              <h3>{item.keterangan}</h3>
              <span>{item.jenis === "pemasukan" ? "Pemasukan" : "Pengeluaran"}</span>
            </div>

            <div className="transaksi-kanan">
              <strong className={item.jenis === "pemasukan" ? "uang-masuk" : "uang-keluar"}>
                {item.jenis === "pemasukan" ? "+" : "-"}
                {formatRupiah(item.nominal)}
              </strong>

              <button type="button" className="hapus-transaksi" onClick={() => props.onHapus(item.id)}>
                Hapus
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default DaftarTransaksi;
