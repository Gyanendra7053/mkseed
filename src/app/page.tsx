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
      {/* Hero section */}
      <Hero />

      {/* Expect section: Partner logos & Measurable improvements */}
      <Expect />

      {/* Solutions section: Interactive AI-powered solution tabs */}
      <Solution />

      {/* Differentiators section */}
      <Differentiators />

      {/* Help section: Central spine alternating timeline */}
      <Help />

      {/* Partners section: Legal technology ecosystem partners */}
      <Partners />

      {/* Client Testimonials section */}
      <Testimonials />

      {/* News and Blogs section */}
      <NewsAndBlogs />

      {/* FAQs section */}
      <Faqs />
    </main>
  );
}
