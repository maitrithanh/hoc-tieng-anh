import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IpaHero from "@/components/lesson/IpaHero";
import IpaPractice from "@/components/lesson/IpaPractice";
import "@/app/ipa.css";

export const metadata: Metadata = { title: "Luyện IPA tiếng Anh" };

export default async function IpaPage({ params }: PageProps<"/hoc/[language]/ipa">) {
  if ((await params).language !== "en") notFound();
  return <div className="wrap"><IpaHero /><IpaPractice /></div>;
}
