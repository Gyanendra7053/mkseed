import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesPillars from "@/components/services/ServicesPillars";
import ServicesDeliveryModel from "@/components/services/ServicesDeliveryModel";
import Expect from "@/components/home/Expect";
import Testimonials from "@/components/home/Testimonials";

export const metadata: Metadata = {
  title: "Specialised Legal Services & Solutions | Mk Seed Solutions",
  description:
    "Explore Mk Seed Solutions' end-to-end legal services: Contract Lifecycle Management (CLM), Legal Operations, Compliance & Risk Governance, and Legal AI-as-a-Service.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      {/* 1. Services Hero */}
      <ServicesHero />

      {/* 2. Interactive Core Pillars Deep Dive */}
      <ServicesPillars />

      {/* 3. Delivery Model & Methodology */}
      <ServicesDeliveryModel />

      {/* 4. Measurable Expected Outcomes & Global Partners */}
      <Expect />

      {/* 5. Client Testimonials */}
      <Testimonials />
    </main>
  );
}
