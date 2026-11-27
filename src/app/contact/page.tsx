import type { Metadata } from "next";
import ContactSection from "@/components/contact/ContactSection";
import ContactTestimonials from "@/components/contact/ContactTestimonials";
import ContactCareersBanner from "@/components/contact/ContactCareersBanner";

export const metadata: Metadata = {
  title: "Contact Mk seed | Operations, Compliance & AI Solutions",
  description:
    "Tell us what your team is trying to solve, scale, or improve. We'll connect you with the right team across contracts, compliance, Mk seed operations, and Mk seed AI.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactSection />
      <ContactTestimonials />
      <ContactCareersBanner />
    </main>
  );
}
