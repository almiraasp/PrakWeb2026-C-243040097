import { NextResponse } from "next/server";
import { getSemuaTanaman, setSemuaTanaman } from "@/lib/tanamanStore";

// GET /api/tanaman
export async function GET() {
  const daftarTanaman = getSemuaTanaman();

  return NextResponse.json(
    {
      total: daftarTanaman.length,
      data: daftarTanaman,
    },
    { status: 200 },
  );
}

// POST /api/tanaman
export async function POST(request) {
  try {
    const body = await request.json();

    const { nama, jenis, lokasi, frekuensiSiram, status, catatan } = body;

    if (
      typeof nama !== "string" ||
      !nama.trim() ||
      typeof jenis !== "string" ||
      !jenis.trim() ||
      typeof lokasi !== "string" ||
      !lokasi.trim() ||
      typeof frekuensiSiram !== "string" ||
      !frekuensiSiram.trim() ||
      typeof status !== "string" ||
      !status.trim() ||
      typeof catatan !== "string"
    ) {
      return NextResponse.json({ pesan: "Data tanaman tidak lengkap atau tidak valid." }, { status: 400 });
    }

    const daftarTanaman = getSemuaTanaman();

    const tanamanBaru = {
      id: daftarTanaman.length ? Math.max(...daftarTanaman.map((item) => item.id)) + 1 : 1,
      nama: nama.trim(),
      jenis: jenis.trim(),
      lokasi: lokasi.trim(),
      frekuensiSiram: frekuensiSiram.trim(),
      status: status.trim(),
      catatan: catatan.trim(),
    };

    setSemuaTanaman([...daftarTanaman, tanamanBaru]);

    return NextResponse.json(
      {
        pesan: "Tanaman berhasil ditambahkan.",
        data: tanamanBaru,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }
}
