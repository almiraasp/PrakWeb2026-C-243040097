import { notFound } from "next/navigation";

export default async function DetailResepPage({ params }) {
  const { id } = await params;

  let resep;

  try {
    const res = await fetch(`https://dummyjson.com/recipes/${id}`, { cache: "no-store" });

    if (!res.ok) {
      notFound();
    }

    resep = await res.json();
  } catch (error) {
    if (error?.digest?.startsWith("NEXT_HTTP_ERROR_FALLBACK;404")) {
      throw error;
    }

    throw new Error("Gagal mengambil data resep dari API.");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-semibold text-amber-700">INSPIRASI RESEP</p>

        <h1 className="mt-2 text-3xl font-bold text-stone-900">{resep.name}</h1>

        <p className="mt-2 text-sm text-stone-600">
          {resep.cuisine} • {resep.difficulty}
        </p>
      </div>

      <img src={resep.image} alt={resep.name} className="h-72 w-full rounded-xl object-cover" />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg bg-white p-3 shadow-sm">
          <p className="text-xs text-stone-500">Persiapan</p>
          <p className="font-bold text-stone-900">{resep.prepTimeMinutes} menit</p>
        </div>

        <div className="rounded-lg bg-white p-3 shadow-sm">
          <p className="text-xs text-stone-500">Memasak</p>
          <p className="font-bold text-stone-900">{resep.cookTimeMinutes} menit</p>
        </div>

        <div className="rounded-lg bg-white p-3 shadow-sm">
          <p className="text-xs text-stone-500">Porsi</p>
          <p className="font-bold text-stone-900">{resep.servings}</p>
        </div>

        <div className="rounded-lg bg-white p-3 shadow-sm">
          <p className="text-xs text-stone-500">Kalori</p>
          <p className="font-bold text-stone-900">{resep.caloriesPerServing} kkal</p>
        </div>
      </div>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-xl font-bold text-stone-900">Bahan-Bahan</h2>

        <ul className="list-inside list-disc space-y-2 text-sm text-stone-700">
          {resep.ingredients.map((bahan, index) => (
            <li key={index}>{bahan}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-xl font-bold text-stone-900">Langkah Memasak</h2>

        <ol className="list-inside list-decimal space-y-3 text-sm text-stone-700">
          {resep.instructions.map((langkah, index) => (
            <li key={index}>{langkah}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
