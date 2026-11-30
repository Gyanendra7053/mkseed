import type { Metadata } from "next";
import IndustriesHero from "@/components/industries/IndustriesHero";
import IndustriesGrid from "@/components/industries/IndustriesGrid";
import IndustriesCaseStudies from "@/components/industries/IndustriesCaseStudies";
import Partners from "@/components/home/Partners";
import Testimonials from "@/components/home/Testimonials";

export const metadata: Metadata = {
  title: "Target Industries & Sector Solutions | Mk Seed Solutions",
  description:
    "Discover how Mk Seed Solutions empowers Automotive, Private Equity, SaaS, Healthcare, Financial Services, and Energy sectors with tailored legal delivery.",
};

export default function IndustriesPage() {
  return (
    <main className="min-h-screen">
      {/* 1. Industries Hero */}
      <IndustriesHero />

      {/* 2. Target Industries Grid */}
      <IndustriesGrid />

      {/* 3. Proven Sector Results & Case Studies */}
      <IndustriesCaseStudies />

      {/* 4. Ecosystem Technology Partners */}
      <Partners />

      {/* 5. Client Testimonials */}
      <Testimonials />
    </main>
  );
}
