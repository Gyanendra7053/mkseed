import type { Metadata } from "next";
import CareersHero from "@/components/careers/CareersHero";
import CareersWhy from "@/components/careers/CareersWhy";
import CareersValues from "@/components/careers/CareersValues";
import CareersFaq from "@/components/careers/CareersFaq";
import CareersCta from "@/components/careers/CareersCta";

export const metadata: Metadata = {
  title: "Careers at Mk Seed Solutions | Build Your Career in LegalTech & AI",
  description:
    "Build your career at the intersection of legal expertise, technology, and AI. Learn about our culture, values, and why talented professionals choose Mk Seed Solutions.",
};

export default function CareersPage() {
  return (
    <main className="min-h-screen">
      {/* 1. Careers Hero with team visual & We're hiring badge */}
      <CareersHero />

      {/* 2. Why Mk Seed Solutions (4 cards) */}
      <CareersWhy />

      {/* 3. Values and Philosophy (5 cards: 2 top, 3 bottom) */}
      <CareersValues />

      {/* 4. FAQs (2-column pill accordion) */}
      <CareersFaq />

      {/* 5. Closing Call-to-Action */}
      <CareersCta />
    </main>
  );
}
