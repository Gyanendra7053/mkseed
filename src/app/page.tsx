import Hero from "@/components/home/Hero";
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
      {/* 1. Hero Section with AI & Attorney oversight, trust badges, portrait & stats */}
      <Hero />

      {/* 2. Global Partners bar & What to Expect measurable metrics */}
      <Expect />

      {/* 3. AI-Powered Legal Solutions Interactive Tabs */}
      <Solution />

      {/* 4. Differentiators with Connected Workflow Diagram */}
      <Differentiators />

      {/* 5. How We Help Alternating Central Spine Timeline */}
      <Help />

      {/* 6. Legal Technology Ecosystem Partners */}
      <Partners />

      {/* 7. Client Testimonials */}
      <Testimonials />

      {/* 8. News & Blogs */}
      <NewsAndBlogs />

      {/* 9. FAQs Accordion */}
      <Faqs />
    </main>
  );
}
