"use client";

import { useEffect, useState } from "react";

const dataKosong = {
  nama: "",
  jenis: "",
  lokasi: "",
  frekuensiSiram: "",
  status: "Sehat",
  catatan: "",
};

export default function KoleksiTanamanClient() {
  const [daftarTanaman, setDaftarTanaman] = useState([]);
  const [form, setForm] = useState(dataKosong);
  const [idEdit, setIdEdit] = useState(null);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(true);

  async function ambilTanaman() {
    try {
      setLoading(true);

      const res = await fetch("/api/tanaman");
      const hasil = await res.json();

      if (!res.ok) {
        throw new Error(hasil.pesan || "Gagal mengambil data.");
      }

      setDaftarTanaman(hasil.data);
    } catch (error) {
      setPesan(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    ambilTanaman();
  }, []);

  function ubahInput(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  async function simpanTanaman(event) {
    event.preventDefault();

    try {
      const url = idEdit ? `/api/tanaman/${idEdit}` : "/api/tanaman";

      const method = idEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const hasil = await res.json();

      if (!res.ok) {
        throw new Error(hasil.pesan || "Gagal menyimpan data.");
      }

      setPesan(hasil.pesan);
      setForm(dataKosong);
      setIdEdit(null);

      await ambilTanaman();
    } catch (error) {
      setPesan(error.message);
    }
  }

  function mulaiEdit(tanaman) {
    setIdEdit(tanaman.id);

    setForm({
      nama: tanaman.nama,
      jenis: tanaman.jenis,
      lokasi: tanaman.lokasi,
      frekuensiSiram: tanaman.frekuensiSiram,
      status: tanaman.status,
      catatan: tanaman.catatan,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function hapusTanaman(id) {
    const yakin = window.confirm("Yakin ingin menghapus tanaman ini?");

    if (!yakin) return;

    try {
      const res = await fetch(`/api/tanaman/${id}`, {
        method: "DELETE",
      });

      const hasil = await res.json();

      if (!res.ok) {
        throw new Error(hasil.pesan || "Gagal menghapus data.");
      }

      setPesan(hasil.pesan);
      await ambilTanaman();
    } catch (error) {
      setPesan(error.message);
    }
  }

  function batalEdit() {
    setIdEdit(null);
    setForm(dataKosong);
    setPesan("");
  }

  return (
    <div>
      <form className="form-card" onSubmit={simpanTanaman}>
        <h2>{idEdit ? "Edit Tanaman" : "Tambah Tanaman Baru"}</h2>

        <div className="form-group">
          <label>Nama Tanaman</label>
          <input name="nama" value={form.nama} onChange={ubahInput} placeholder="Contoh: Monstera" required />
        </div>

        <div className="form-group">
          <label>Jenis Tanaman</label>
          <input name="jenis" value={form.jenis} onChange={ubahInput} placeholder="Contoh: Tanaman Hias" required />
        </div>

        <div className="form-group">
          <label>Lokasi Tanaman</label>
          <input name="lokasi" value={form.lokasi} onChange={ubahInput} placeholder="Contoh: Ruang Tamu" required />
        </div>

        <div className="form-group">
          <label>Frekuensi Penyiraman</label>
          <input name="frekuensiSiram" value={form.frekuensiSiram} onChange={ubahInput} placeholder="Contoh: 2 kali seminggu" required />
        </div>

        <div className="form-group">
          <label>Kondisi Tanaman</label>
          <select name="status" value={form.status} onChange={ubahInput}>
            <option value="Sehat">Sehat</option>
            <option value="Perlu Perhatian">Perlu Perhatian</option>
            <option value="Kurang Sehat">Kurang Sehat</option>
          </select>
        </div>

        <div className="form-group">
          <label>Catatan Perawatan</label>
          <textarea name="catatan" value={form.catatan} onChange={ubahInput} placeholder="Tambahkan catatan..." />
        </div>

        <button className="button" type="submit">
          {idEdit ? "Simpan Perubahan" : "Tambah Tanaman"}
        </button>

        {idEdit && (
          <button className="button secondary" type="button" onClick={batalEdit}>
            Batal Edit
          </button>
        )}
      </form>

      {pesan && <div className="notice">{pesan}</div>}

      <div className="section-title" style={{ marginTop: 45 }}>
        <h2>My Green Collection 🌿</h2>
        <p>Jumlah tanaman: {daftarTanaman.length}</p>
      </div>

      {loading ? (
        <p>Sedang mengambil data koleksi...</p>
      ) : daftarTanaman.length === 0 ? (
        <p>Belum ada tanaman dalam koleksimu.</p>
      ) : (
        <div className="plant-grid">
          {daftarTanaman.map((tanaman) => (
            <article className="plant-card" key={tanaman.id}>
              <div className="plant-symbol">🪴</div>

              <h3>{tanaman.nama}</h3>
              <p>{tanaman.jenis}</p>

              <span className="badge-status">{tanaman.status}</span>

              <p>
                <strong>Lokasi:</strong> {tanaman.lokasi}
              </p>
              <p>
                <strong>Penyiraman:</strong> {tanaman.frekuensiSiram}
              </p>
              <p>
                <strong>Catatan:</strong> {tanaman.catatan || "-"}
              </p>

              <div className="action-row">
                <button className="action-button" onClick={() => mulaiEdit(tanaman)}>
                  Edit
                </button>

                <button className="action-button delete" onClick={() => hapusTanaman(tanaman.id)}>
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
