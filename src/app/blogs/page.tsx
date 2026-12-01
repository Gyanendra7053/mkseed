import type { Metadata } from "next";
import BlogsHero from "@/components/blogs/BlogsHero";
import BlogsGrid from "@/components/blogs/BlogsGrid";
import BlogsNewsletter from "@/components/blogs/BlogsNewsletter";

export const metadata: Metadata = {
  title: "Blogs & LegalTech Guides | M&K Seed Global",
  description:
    "Explore practical blogs and guides on CLM implementation, contract playbooks, AI contract analysis, lemon law litigation, and FINRA compliance at M&K Seed Global.",
};

export default function BlogsPage() {
  return (
    <main className="min-h-screen">
      {/* 1. Blogs Hero & Featured Guide */}
      <BlogsHero />

      {/* 2. Searchable & Filterable Blog Feed with Article Reader */}
      <BlogsGrid />

      {/* 3. Newsletter & Advisory CTA */}
      <BlogsNewsletter />
    </main>
  );
}
