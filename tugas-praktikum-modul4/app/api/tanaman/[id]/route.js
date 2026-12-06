import { NextResponse } from "next/server";
import { getSemuaTanaman, setSemuaTanaman } from "@/lib/tanamanStore";

// GET /api/tanaman/:id
export async function GET(_request, { params }) {
  const { id } = await params;

  const tanaman = getSemuaTanaman().find((item) => item.id === Number(id));

  if (!tanaman) {
    return NextResponse.json({ pesan: `Tanaman dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  return NextResponse.json({ data: tanaman }, { status: 200 });
}

// PATCH /api/tanaman/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const daftarTanaman = getSemuaTanaman();

  const indeks = daftarTanaman.findIndex((item) => item.id === Number(id));

  if (indeks === -1) {
    return NextResponse.json({ pesan: `Tanaman dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  try {
    const body = await request.json();

    const kolomDiizinkan = ["nama", "jenis", "lokasi", "frekuensiSiram", "status", "catatan"];

    const kolomDikirim = Object.keys(body);
    const adaKolomTidakValid = kolomDikirim.some((kolom) => !kolomDiizinkan.includes(kolom));

    if (kolomDikirim.length === 0 || adaKolomTidakValid) {
      return NextResponse.json({ pesan: "Data perubahan tidak valid." }, { status: 400 });
    }

    for (const kolom of kolomDikirim) {
      if (typeof body[kolom] !== "string" || (kolom !== "catatan" && !body[kolom].trim())) {
        return NextResponse.json({ pesan: `Nilai ${kolom} tidak valid.` }, { status: 400 });
      }
    }

    const tanamanDiperbarui = {
      ...daftarTanaman[indeks],
    };

    for (const kolom of kolomDikirim) {
      tanamanDiperbarui[kolom] = body[kolom].trim();
    }

    const daftarBaru = [...daftarTanaman];
    daftarBaru[indeks] = tanamanDiperbarui;

    setSemuaTanaman(daftarBaru);

    return NextResponse.json(
      {
        pesan: "Data tanaman berhasil diperbarui.",
        data: tanamanDiperbarui,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }
}

// DELETE /api/tanaman/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarTanaman = getSemuaTanaman();

  const ada = daftarTanaman.some((item) => item.id === Number(id));

  if (!ada) {
    return NextResponse.json({ pesan: `Tanaman dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  setSemuaTanaman(daftarTanaman.filter((item) => item.id !== Number(id)));

  return NextResponse.json({ pesan: `Tanaman dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}
