import { useState, useEffect } from "react";
import "./App.css";

// Komponen latihan
import Kartu from "./Kartu";
import Penghitung from "./Penghitung";
import FormTugas from "./FormTugas";
import ItemTugas from "./ItemTugas";

// Komponen tugas
import FormKeuangan from "./FormKeuangan";
import DaftarTransaksi from "./DaftarTransaksi";
import RingkasanSaldo from "./RingkasanSaldo";

function App() {
  // 1. State untuk navigasi halaman
  const [halaman, setHalaman] = useState("dashboard");

  // =====================================
  // BAGIAN LATIHAN: DAFTAR TUGAS PRAKTIKUM
  // =====================================

  // 2. State utama: daftar tugas
  const [daftarTugas, setDaftarTugas] = useState(() => {
    const dataTersimpan = localStorage.getItem("daftar-tugas");

    if (dataTersimpan) {
      return JSON.parse(dataTersimpan);
    }

    return [
      { id: 1, judul: "Install Node.js dan Vite", selesai: true },
      { id: 2, judul: "Pelajari useState", selesai: false },
    ];
  });

  // Efek A: dijalankan sekali saat aplikasi pertama kali tampil
  useEffect(() => {
    console.log("Aplikasi Daftar Tugas siap digunakan!");
  }, []);

  // Efek B: menyimpan daftar tugas ke localStorage
  useEffect(() => {
    localStorage.setItem("daftar-tugas", JSON.stringify(daftarTugas));
  }, [daftarTugas]);

  // 3. Menambah tugas baru
  const tambahTugas = (judul) => {
    const tugasBaru = {
      id: Date.now(),
      judul: judul,
      selesai: false,
    };

    setDaftarTugas([...daftarTugas, tugasBaru]);
  };

  // 4. Mengubah status tugas
  const ubahStatus = (id) => {
    const daftarBaru = daftarTugas.map((tugas) => {
      if (tugas.id === id) {
        return { ...tugas, selesai: !tugas.selesai };
      }

      return tugas;
    });

    setDaftarTugas(daftarBaru);
  };

  // 5. Menghapus tugas
  const hapusTugas = (id) => {
    setDaftarTugas(daftarTugas.filter((tugas) => tugas.id !== id));
  };

  // 6. Menghitung jumlah tugas selesai
  const jumlahSelesai = daftarTugas.filter((tugas) => tugas.selesai).length;

  // =====================================
  // BAGIAN TUGAS: CATATAN KEUANGAN MINI
  // =====================================

  // 7. State utama: daftar transaksi
  const [transaksi, setTransaksi] = useState(() => {
    const dataTersimpan = localStorage.getItem("catatan-keuangan");

    if (dataTersimpan) {
      return JSON.parse(dataTersimpan);
    }

    return [];
  });

  // Efek C: menyimpan transaksi ke localStorage
  useEffect(() => {
    localStorage.setItem("catatan-keuangan", JSON.stringify(transaksi));
  }, [transaksi]);

  // 8. Menambah transaksi baru
  const tambahTransaksi = (data) => {
    const transaksiBaru = {
      id: Date.now(),
      ...data,
    };

    setTransaksi([...transaksi, transaksiBaru]);
  };

  // 9. Menghapus transaksi
  const hapusTransaksi = (id) => {
    setTransaksi(transaksi.filter((item) => item.id !== id));
  };

  // =====================================
  // TAMPILAN APLIKASI
  // =====================================

  return (
    <div className="app">
      <header className="navbar">
        <h2>PRAKTIKUM WEB.</h2>
        <span>MODUL 2</span>
      </header>

      {/* HALAMAN DASHBOARD */}
      {halaman === "dashboard" && (
        <main className="dashboard">
          <section className="welcome">
            <p>MY LEARNING SPACE</p>
            <h1>Learning Dashboard 👋</h1>
            <p>Dokumentasi latihan dan tugas Praktikum Web.</p>
          </section>

          <section className="menu-praktikum">
            <h2>Menu Praktikum</h2>

            <div className="menu-card">
              <div>
                <span className="menu-icon">📘</span>
                <h3>Latihan</h3>
                <p>Kumpulan hasil latihan praktikum React yang sudah dikerjakan.</p>
              </div>

              <button onClick={() => setHalaman("latihan")}>Buka Latihan →</button>
            </div>

            <div className="menu-card">
              <div>
                <span className="menu-icon">📋</span>
                <h3>Tugas</h3>
                <p>Aplikasi Catatan Keuangan Mini untuk mencatat pemasukan dan pengeluaran.</p>
              </div>

              <button onClick={() => setHalaman("keuangan")}>Buka Tugas →</button>
            </div>
          </section>
        </main>
      )}

      {/* HALAMAN LATIHAN */}
      {halaman === "latihan" && (
        <main className="detail-page">
          <button className="back-button" onClick={() => setHalaman("dashboard")}>
            ← Kembali ke Dashboard
          </button>

          <div className="page-heading">
            <p>MODUL 2 - LATIHAN MANDIRI</p>
            <h1>Daftar Tugas Praktikum</h1>
            <p>Laboratorium Informatika - React Lanjutan</p>
          </div>

          <div className="wadah">
            <Penghitung />

            <Kartu judul="Tambah Tugas Baru">
              <FormTugas onTambah={tambahTugas} />
            </Kartu>

            <Kartu judul="Daftar Tugas">
              <p className="ringkasan">
                {jumlahSelesai} dari {daftarTugas.length} tugas selesai
              </p>

              {daftarTugas.length === 0 ? (
                <p className="kosong">Belum ada tugas. Yuk tambahkan tugas pertamamu!</p>
              ) : (
                <ul className="daftar">
                  {daftarTugas.map((tugas) => (
                    <ItemTugas key={tugas.id} tugas={tugas} onUbahStatus={ubahStatus} onHapus={hapusTugas} />
                  ))}
                </ul>
              )}
            </Kartu>
          </div>
        </main>
      )}

      {/* HALAMAN TUGAS: CATATAN KEUANGAN MINI */}
      {halaman === "keuangan" && (
        <main className="detail-page">
          <button className="back-button" onClick={() => setHalaman("dashboard")}>
            ← Kembali ke Dashboard
          </button>

          <div className="page-heading">
            <p>MODUL 2 - TUGAS TERSTRUKTUR</p>
            <h1>Catatan Keuangan Mini 💰</h1>
            <p>Catat dan pantau pemasukan serta pengeluaran secara sederhana.</p>
          </div>

          <RingkasanSaldo transaksi={transaksi} />

          <Kartu judul="Tambah Transaksi">
            <FormKeuangan onTambah={tambahTransaksi} />
          </Kartu>

          <Kartu judul="Daftar Transaksi">
            <DaftarTransaksi transaksi={transaksi} onHapus={hapusTransaksi} />
          </Kartu>
        </main>
      )}
    </div>
  );
}

export default App;
