import { daftarBuku } from "@/data/buku";
import FilterBuku from "@/components/FilterBuku";

export default function KatalogBukuPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Katalog Buku</h1>

      <p className="mt-1 text-sm text-slate-600">Pilih kategori untuk melihat koleksi buku yang tersedia.</p>

      <div className="mt-6 p-1">
        <FilterBuku daftarBuku={daftarBuku} />
      </div>
    </div>
  );
}
