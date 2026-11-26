import Hero from "@/components/home/Hero";
import OverviewServices from "@/components/home/OverviewServices";
import Expect from "@/components/home/Expect";
import Solution from "@/components/home/Solution";
import Differentiators from "@/components/home/Differentiators";
import Help from "@/components/home/Help";
import Partners from "@/components/home/Partners";
import Testimonials from "@/components/home/Testimonials";
import NewsAndBlogs from "@/components/home/NewsAndBlogs";
import Faqs from "@/components/home/Faqs";

export default function Home() {
  return (
    <main>
      {/* 1. Hero Section with modern architectural visual & 4 pillars */}
      <Hero />

      {/* 2. About Us, Our Services & Conversation Banner */}
      <OverviewServices />

      {/* 3. Global Partners bar & What to Expect measurable metrics */}
      <Expect />

      {/* 4. AI-Powered Legal Solutions Interactive Tabs */}
      <Solution />

      {/* 5. Differentiators with Connected Workflow Diagram */}
      <Differentiators />

      {/* 6. How We Help Alternating Central Spine Timeline */}
      <Help />

      {/* 7. Legal Technology Ecosystem Partners */}
      <Partners />

      {/* 8. Client Testimonials */}
      <Testimonials />

      {/* 9. News & Blogs */}
      <NewsAndBlogs />

      {/* 10. FAQs Accordion */}
      <Faqs />
    </main>
  );
}
