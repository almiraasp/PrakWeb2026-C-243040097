const dataAwal = [
  {
    id: 1,
    nama: "Monstera Deliciosa",
    jenis: "Tanaman Hias",
    lokasi: "Ruang Tamu",
    frekuensiSiram: "2 kali seminggu",
    status: "Sehat",
    catatan: "Daun tumbuh dengan baik.",
  },
  {
    id: 2,
    nama: "Lidah Mertua",
    jenis: "Tanaman Hias",
    lokasi: "Teras",
    frekuensiSiram: "1 kali seminggu",
    status: "Sehat",
    catatan: "Tidak membutuhkan banyak air.",
  },
  {
    id: 3,
    nama: "Sirih Gading",
    jenis: "Tanaman Merambat",
    lokasi: "Kamar",
    frekuensiSiram: "3 kali seminggu",
    status: "Perlu Perhatian",
    catatan: "Perhatikan kondisi daun.",
  },
];

if (!globalThis.daftarTanamanStore) {
  globalThis.daftarTanamanStore = [...dataAwal];
}

export function getSemuaTanaman() {
  return globalThis.daftarTanamanStore;
}

export function setSemuaTanaman(daftarBaru) {
  globalThis.daftarTanamanStore = daftarBaru;
}
