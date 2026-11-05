import { useState } from "react";

function FormKeuangan(props) {
  // 1. State untuk data input transaksi
  const [keterangan, setKeterangan] = useState("");
  const [nominal, setNominal] = useState("");
  const [jenis, setJenis] = useState("pemasukan");

  // 2. Mengirim data transaksi
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!keterangan.trim() || !nominal || Number(nominal) <= 0) {
      alert("Lengkapi keterangan dan nominal dengan benar!");
      return;
    }

    props.onTambah({
      keterangan: keterangan,
      nominal: Number(nominal),
      jenis: jenis,
    });

    // Mengosongkan form setelah data ditambahkan
    setKeterangan("");
    setNominal("");
    setJenis("pemasukan");
  };

  return (
    <form className="form-keuangan" onSubmit={handleSubmit}>
      <label>Keterangan Transaksi</label>
      <input type="text" placeholder="Contoh: Uang makan" value={keterangan} onChange={(e) => setKeterangan(e.target.value)} />

      <label>Nominal (Rp)</label>
      <input type="number" placeholder="Contoh: 50000" min="1" value={nominal} onChange={(e) => setNominal(e.target.value)} />

      <label>Jenis Transaksi</label>
      <select value={jenis} onChange={(e) => setJenis(e.target.value)}>
        <option value="pemasukan">Pemasukan</option>
        <option value="pengeluaran">Pengeluaran</option>
      </select>

      <button type="submit" className="submit-keuangan">
        Tambah Transaksi
      </button>
    </form>
  );
}

export default FormKeuangan;
