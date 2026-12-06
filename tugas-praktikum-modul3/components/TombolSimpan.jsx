"use client";

import { useState } from "react";

export default function TombolSimpan({ judulPlaylist }) {
  const [tersimpan, setTersimpan] = useState(false);

  function handleKlik() {
    setTersimpan((sebelumnya) => !sebelumnya);
  }

  return (
    <button
      type="button"
      onClick={handleKlik}
      className={`rounded-full px-6 py-3 text-sm font-bold transition ${tersimpan ? "bg-emerald-400 text-[#07110d]" : "border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-[#07110d]"}`}
    >
      {tersimpan ? "✓ Album Tersimpan" : "+ Simpan Album"}
    </button>
  );
}
