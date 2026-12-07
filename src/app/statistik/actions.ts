"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { neueSitzung, passwortRichtig, SITZUNG_COOKIE, SITZUNG_TAGE } from "@/lib/statistik";

// Einfache Bremse gegen Durchprobieren (im Speicher dieses Servers)
const versuche = new Map<string, number[]>();

export async function anmelden(formData: FormData) {
  const ip = ((await headers()).get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";
  const jetzt = Date.now();
  const liste = (versuche.get(ip) ?? []).filter((t) => jetzt - t < 15 * 60 * 1000);
  if (liste.length >= 5) redirect("/statistik?fehler=gesperrt");

  if (!passwortRichtig(String(formData.get("passwort") ?? ""))) {
    liste.push(jetzt);
    versuche.set(ip, liste);
    redirect("/statistik?fehler=1");
  }
  versuche.delete(ip);
  (await cookies()).set(SITZUNG_COOKIE, neueSitzung(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SITZUNG_TAGE * 86400,
  });
  redirect("/statistik");
}

export async function abmelden() {
  (await cookies()).delete(SITZUNG_COOKIE);
  redirect("/statistik");
}
