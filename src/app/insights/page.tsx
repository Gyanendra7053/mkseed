import type { Metadata } from "next";
import InsightsHero from "@/components/insights/InsightsHero";
import InsightsFeed from "@/components/insights/InsightsFeed";
import InsightsCalculatorCta from "@/components/insights/InsightsCalculatorCta";
import NewsAndBlogs from "@/components/home/NewsAndBlogs";

export const metadata: Metadata = {
  title: "Legal Operations & AI Insights | Mk Seed Solutions",
  description:
    "Explore strategic insights, research papers, and practitioner guides on contract management, legal AI, and modern legal operations by Mk Seed Solutions.",
};

export default function InsightsPage() {
  return (
    <main className="min-h-screen">
      {/* 1. Insights Hero */}
      <InsightsHero />

      {/* 2. Filterable Research & Articles Feed */}
      <InsightsFeed />

      {/* 3. Interactive NDA Cost Savings Calculator */}
      <InsightsCalculatorCta />

      {/* 4. News & Industry Press Highlights */}
      <NewsAndBlogs />
    </main>
  );
}
