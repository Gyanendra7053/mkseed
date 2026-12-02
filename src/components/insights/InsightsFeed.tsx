"use client";

import { useState } from "react";
import Link from "next/link";

interface Article {
  id: string;
  category: "AI & Technology" | "Contract Lifecycle Management" | "Legal Operations" | "Compliance & Risk";
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  author: string;
  tag: string;
}

export default function InsightsFeed() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const articles: Article[] = [
    {
      id: "clm-provider-year",
      category: "Contract Lifecycle Management",
      title: "M&K Seed Global Named Contract Management Solution Provider of the Year",
      date: "November 2026",
      readTime: "4 min read",
      author: "LegalTech Breakthrough Awards",
      tag: "Awards & Industry",
      excerpt:
        "Recognized for pioneering hybrid human-in-the-loop contract abstraction, AI-powered redlining, and enterprise CLM data migrations that reduce contract cycle times by over 60%.",
    },
    {
      id: "automotive-warranty-ai",
      category: "AI & Technology",
      title: "How Predictive Analytics and Machine Learning are Reshaping Warranty Claim Litigation",
      date: "October 2026",
      readTime: "7 min read",
      author: "Litigation Practice Group",
      tag: "Automotive & AI",
      excerpt:
        "A deep dive into how automotive General Counsels are replacing fragmented outside counsel networks with standardized predictive models to defend lemon law and warranty claims across multi-state dockets.",
    },
    {
      id: "alsp-talent-gap",
      category: "Legal Operations",
      title: "The 2026 Legal Operations Playbook: Bridging the In-House Talent Gap Without Permanent Overhead",
      date: "September 2026",
      readTime: "6 min read",
      author: "Legal Operations Advisory",
      tag: "Legal Ops",
      excerpt:
        "Why leading corporate legal departments are turning to Alternative Legal Service Providers (ALSPs) to eliminate high billable hour costs while preserving attorney-supervised quality.",
    },
    {
      id: "pe-deal-acceleration",
      category: "Contract Lifecycle Management",
      title: "Accelerating Private Equity M&A Due Diligence: 70% Turnaround Reduction Through Applied AI",
      date: "August 2026",
      readTime: "5 min read",
      author: "M&A Advisory Team",
      tag: "Private Equity",
      excerpt:
        "How deal teams leverage automated NDA platforms and rapid contract clause abstraction to identify change-of-control, assignment, and non-solicitation risks days ahead of closing.",
    },
    {
      id: "finra-genai-surveillance",
      category: "Compliance & Risk",
      title: "FINRA Surveillance in the Age of Generative AI: Mitigating Communication Risk in Financial Services",
      date: "July 2026",
      readTime: "8 min read",
      author: "Regulatory Compliance Group",
      tag: "FINRA & Compliance",
      excerpt:
        "Practical guidance for broker-dealers and registered investment advisors on deploying automated communications surveillance that meets strict regulatory standards with zero compliance drift.",
    },
    {
      id: "defensible-prompt-architecture",
      category: "AI & Technology",
      title: "Building Defensible Prompt Architectures for In-House Corporate Legal Departments",
      date: "June 2026",
      readTime: "6 min read",
      author: "Legal AI Practice Head",
      tag: "Applied AI",
      excerpt:
        "Translating large language model capabilities into reliable, defensible legal work: multi-shot prompting, grounded vector search, and attorney verification protocols.",
    },
  ];

  const categories = [
    "All",
    "Contract Lifecycle Management",
    "AI & Technology",
    "Legal Operations",
    "Compliance & Risk",
  ];

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <section id="articles-feed" className="bg-[#f4efe2] py-20 sm:py-28 border-b border-[#e4dcc9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-4xl mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#032635]/60 block mb-2">
            Research &amp; Analysis
          </span>
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#032635] tracking-tight leading-[1.18]">
            Latest research, strategic insights, and practical playbooks
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Curated by our senior legal technology architects, regulatory analysts, and commercial practice leaders.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 pb-4 border-b border-[#e4dcc9]">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? articles.length
                : articles.filter((a) => a.category === cat).length;
            const isActive = selectedCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-[#032635] text-white shadow-sm"
                    : "bg-white text-[#032635] hover:bg-white/80 border border-[#e4dcc9]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    isActive ? "bg-white/20 text-[#b4dff7]" : "bg-[#f4efe2] text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-3xl p-7 sm:p-8 border border-[#e4dcc9] hover:border-[#b4dff7] shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Meta row */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#f4efe2] text-[#032635] border border-[#e4dcc9]">
                    {article.category}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {article.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#032635] group-hover:text-[#08435c] transition-colors leading-snug mt-2">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed font-normal">
                  {article.excerpt}
                </p>
              </div>

              {/* Footer */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-400 font-medium">{article.date}</p>
                  <p className="text-xs font-semibold text-[#032635]">{article.author}</p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#032635] group-hover:text-[#08435c] transition-colors"
                >
                  <span>Read Brief</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
