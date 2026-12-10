"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const SERVICE_RATES: Record<string, Record<string, number>> = {
  "Regular Boarding": { Kucing: 35000, Anjing: 50000 },
  "Premium Boarding": { Kucing: 50000, Anjing: 70000 },
  Daycare: { Kucing: 25000, Anjing: 35000 },
};

function readReservation(formData: FormData) {
  const ownerName = String(formData.get("ownerName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const petName = String(formData.get("petName") ?? "").trim();
  const petType = String(formData.get("petType") ?? "");
  const petBreed = String(formData.get("petBreed") ?? "").trim();
  const service = String(formData.get("service") ?? "");
  const checkInText = String(formData.get("checkIn") ?? "");
  const checkOutText = String(formData.get("checkOut") ?? "");
  const isPaid = formData.get("isPaid") === "on";

  if (!ownerName || !phone || !petName || !petBreed || !checkInText || !checkOutText) {
    throw new Error("Semua kolom wajib diisi.");
  }

  if (!["Kucing", "Anjing"].includes(petType)) {
    throw new Error("Jenis hewan tidak valid.");
  }

  if (!SERVICE_RATES[service]?.[petType]) {
    throw new Error("Jenis layanan tidak valid.");
  }

  const checkIn = new Date(`${checkInText}T00:00:00.000Z`);
  const checkOut = new Date(`${checkOutText}T00:00:00.000Z`);

  if (Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime())) {
    throw new Error("Tanggal penitipan tidak valid.");
  }

  const duration = Math.round((checkOut.getTime() - checkIn.getTime()) / 86400000);
  if (duration < 1) {
    throw new Error("Tanggal keluar harus setelah tanggal masuk, minimal satu malam.");
  }

  const dailyRate = SERVICE_RATES[service][petType];
  const totalPrice = dailyRate * duration;

  return {
    ownerName,
    phone,
    petName,
    petType,
    petBreed,
    service,
    checkIn,
    checkOut,
    totalPrice,
    isPaid,
  };
}

export async function createReservation(formData: FormData) {
  const data = readReservation(formData);
  await prisma.reservation.create({ data });
  revalidatePath("/");
  redirect("/");
}

export async function updateReservation(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) throw new Error("ID reservasi tidak valid.");

  const data = readReservation(formData);
  await prisma.reservation.update({ where: { id }, data });
  revalidatePath("/");
  redirect("/");
}

export async function updateReservationStatus(formData: FormData) {
  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "");
  const allowed = ["Menunggu", "Sedang Dititipkan", "Selesai", "Dibatalkan"];

  if (!Number.isInteger(id) || id <= 0 || !allowed.includes(status)) {
    throw new Error("Data status tidak valid.");
  }

  await prisma.reservation.update({ where: { id }, data: { status } });
  revalidatePath("/");
}

export async function deleteReservation(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) throw new Error("ID reservasi tidak valid.");

  await prisma.reservation.delete({ where: { id } });
  revalidatePath("/");
  redirect("/");
}
