"use client";

import { useState } from "react";
import Link from "next/link";

interface BlogPost {
  id: string;
  category:
    | "CLM & Playbooks"
    | "Legal AI"
    | "Legal Operations"
    | "Litigation & Automotive"
    | "Compliance & Risk";
  title: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
}

export default function BlogsGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const posts: BlogPost[] = [
    {
      id: "how-to-implement-clm",
      category: "CLM & Playbooks",
      title: "How to Implement CLM: A Step-by-Step Guide for Legal Teams",
      date: "November 24, 2026",
      readTime: "8 min read",
      author: "CLM Implementation Team",
      excerpt:
        "A practical framework covering workflow design, contract data migration, enterprise integrations, testing, user adoption, and continuous post-launch optimization.",
      keyTakeaways: [
        "Map current intake and approval bottlenecks before configuring software.",
        "Cleanse and standardize legacy contract metadata prior to migration.",
        "Pair CLM rollout with attorney-backed playbooks to accelerate user adoption.",
      ],
      sections: [
        {
          heading: "1. Align Workflows Before Selecting Tools",
          body: "Successful Contract Lifecycle Management implementations begin with process clarity. Before configuring fields or routing logic, legal teams should audit contract types, approval thresholds, and stakeholder handoffs across Sales, Procurement, and Finance.",
        },
        {
          heading: "2. Execute Clean Contract Data Migration",
          body: "Migrating unstructured legacy PDFs without metadata validation undermines searchability. Utilizing hybrid AI extraction paired with legal review ensures key obligations, renewal triggers, and liability caps are structured accurately from day one.",
        },
        {
          heading: "3. Drive Adoption with Post-Launch Optimization",
          body: "Implementation does not end at go-live. Continuous tracking of cycle times, redline frequency, and playbook deviations allows General Counsels to refine templates and unlock measurable ROI.",
        },
      ],
    },
    {
      id: "contract-playbooks-consistency",
      category: "CLM & Playbooks",
      title: "Contract Playbooks: Bringing Consistency to Contract Review & Negotiation",
      date: "November 15, 2026",
      readTime: "6 min read",
      author: "Commercial Contracts Practice",
      excerpt:
        "Learn how to codify preferred negotiation positions, fallback rules, red lines, and escalation paths to cut deal turnaround times and empower junior reviewers.",
      keyTakeaways: [
        "Define clear Preferred, Fallback, and Walk-Away positions for high-friction clauses.",
        "Establish objective escalation matrices so senior counsel focus only on material risks.",
        "Embed playbook rules directly into AI-assisted first-pass review workflows.",
      ],
      sections: [
        {
          heading: "Why Ad-Hoc Redlining Slows Revenue",
          body: "Without standardized playbooks, every reviewer interprets limitation of liability, indemnification, and IP ownership differently. This inconsistency extends negotiation cycles and creates uneven enterprise risk exposure.",
        },
        {
          heading: "Structuring Actionable Playbooks",
          body: "Effective contract playbooks pair crisp clause rationale with pre-approved alternative language. When combined with AI first-pass screening, teams reduce routine commercial review turnaround times by over 60%.",
        },
      ],
    },
    {
      id: "contract-migration-guide",
      category: "CLM & Playbooks",
      title: "Contract Migration: Practical Guide for Legal Teams",
      date: "November 2, 2026",
      readTime: "7 min read",
      author: "Data & Migration Advisory",
      excerpt:
        "Best practices for auditing sprawling legacy repositories, organizing executed agreements, and migrating complex contract portfolios without disrupting active deals.",
      keyTakeaways: [
        "Inventory repositories across shared drives, email archives, and CRM folders.",
        "Distinguish active Master Agreements and Statements of Work from expired paper.",
        "Validate OCR accuracy and clause abstractions with attorney quality checks.",
      ],
      sections: [
        {
          heading: "Taming Fragmented Legacy Repositories",
          body: "During M&A integrations or CLM upgrades, legal teams often inherit thousands of poorly named files. Establishing a structured family-tree hierarchy linking MSAs, amendments, and order forms is essential before data import.",
        },
        {
          heading: "Balancing Automation with Legal Verification",
          body: "AI extraction dramatically accelerates metadata capture for effective dates, governing law, and auto-renewal notices. Pairing automated extraction with experienced legal analysts eliminates missing schedules and misaligned terms.",
        },
      ],
    },
    {
      id: "ai-contract-analysis-responsibility",
      category: "Legal AI",
      title: "AI Contract Analysis: Technology, Application, and Legal Responsibility",
      date: "October 22, 2026",
      readTime: "7 min read",
      author: "Legal AI Architecture Group",
      excerpt:
        "A clear-eyed look into how generative AI and NLP extract contract obligations, their technical boundaries, and why human-in-the-loop governance remains essential.",
      keyTakeaways: [
        "LLMs excel at pattern identification and initial issue-spotting across large document sets.",
        "Defensible legal work requires grounding AI outputs in verified corporate playbooks.",
        "Human attorney accountability safeguards privilege, accuracy, and ethical compliance.",
      ],
      sections: [
        {
          heading: "Capabilities vs. Practical Limitations",
          body: "Modern legal AI tools can parse non-standard clauses and summarize multi-party contracts in seconds. However, subtle cross-references, missing definitions, and commercial context still demand seasoned legal judgment.",
        },
        {
          heading: "Designing Human-in-the-Loop Governance",
          body: "At M&K Seed Global, AI handles rapid ingestion and clause comparison while licensed attorneys verify risk flags and craft tailored redlines—combining machine speed with institutional defensibility.",
        },
      ],
    },
    {
      id: "lemon-law-claims-automotive",
      category: "Litigation & Automotive",
      title: "Lemon Law Claims for Automotive Manufacturers: From Warranty Complaint to Litigation",
      date: "October 11, 2026",
      readTime: "6 min read",
      author: "Automotive Litigation Team",
      excerpt:
        "How automotive OEMs manage surging multi-state warranty claims, standardize evidence review, and control outside counsel spend across recurring litigation dockets.",
      keyTakeaways: [
        "Standardized pleadings and discovery playbooks reduce per-matter defense cost.",
        "Early technical repair-order analysis surfaces viable buyback or settlement opportunities.",
        "Dedicated ALSP litigation pods scale seamlessly during seasonal claim spikes.",
      ],
      sections: [
        {
          heading: "The Rising Cost of Multi-State Warranty Dockets",
          body: "Automotive manufacturers face thousands of parallel consumer warranty and lemon law filings each year. Relying solely on fragmented local outside counsel drives unpredictable hourly billing and inconsistent reporting.",
        },
        {
          heading: "Centralized Litigation Support at Scale",
          body: "By centralizing repair history abstraction, initial discovery drafting, and arbitration packet preparation within a dedicated legal operations pod, OEM legal departments slash cycle times and save millions annually.",
        },
      ],
    },
    {
      id: "ai-accelerated-nda-review",
      category: "Legal AI",
      title: "AI-Accelerated NDA Review for Private Equity & High-Velocity Deal Teams",
      date: "September 28, 2026",
      readTime: "5 min read",
      author: "Private Equity Practice Group",
      excerpt:
        "Eliminate deal-desk bottlenecks with automated non-disclosure agreement screening built for private equity firms, investment banks, and corporate development teams.",
      keyTakeaways: [
        "Turn around third-party NDAs in hours instead of days.",
        "Automatically flag non-solicit, standstill, and lock-up provisions against PE playbooks.",
        "Free senior deal counsel from repetitive first-pass NDA markups.",
      ],
      sections: [
        {
          heading: "Why NDAs Stall Early Deal Momentum",
          body: "Private equity and corporate M&A teams review hundreds of target NDAs every quarter. Even small delays in NDA execution can put buyers at a competitive disadvantage in fast-moving auctions.",
        },
        {
          heading: "Automated Triage Meets Attorney Precision",
          body: "Our AI-accelerated NDA workflow instantly compares counterparty drafts against fund-specific parameters, highlights hidden restrictions on portfolio companies, and delivers negotiation-ready redlines under strict 24-hour SLAs.",
        },
      ],
    },
    {
      id: "scaling-with-alsp-models",
      category: "Legal Operations",
      title: "Scaling Corporate Legal Departments with Alternative Legal Service Providers (ALSPs)",
      date: "September 14, 2026",
      readTime: "6 min read",
      author: "Legal Operations Advisory",
      excerpt:
        "How General Counsels bridge capacity gaps, optimize legal spend, and deploy flexible virtual attorney teams without expanding permanent headcount.",
      keyTakeaways: [
        "Shift routine, high-volume contract and discovery work from hourly law firms to fixed-fee pods.",
        "Maintain direct operational visibility with standardized SLAs and spend dashboards.",
        "Scale specialized capacity up or down around M&A surges or regulatory reviews.",
      ],
      sections: [
        {
          heading: "Doing More with Lean In-House Budgets",
          body: "Modern General Counsels are asked to support expanding business complexity without proportional headcount growth. Partnering with an agile ALSP transforms fixed overhead into elastic, accountable delivery.",
        },
        {
          heading: "Seamless Integration with Internal Teams",
          body: "Virtual attorneys and paralegals embed directly into client matter management tools and Slack/Teams channels—operating as a cohesive extension of the internal legal department.",
        },
      ],
    },
    {
      id: "finra-aml-compliance-readiness",
      category: "Compliance & Risk",
      title: "FINRA & AML Compliance Readiness: Navigating Regulatory Surveillance at Scale",
      date: "August 30, 2026",
      readTime: "7 min read",
      author: "Regulatory Compliance Team",
      excerpt:
        "Operational frameworks for managing broker-dealer electronic communication reviews, AML/OFAC screenings, and audit-ready documentation with zero compliance drift.",
      keyTakeaways: [
        "Combine lexicon-driven AI alerts with trained compliance analysts to cut false positives.",
        "Document clear evidentiary review trails to satisfy FINRA and SEC examiners.",
        "Harmonize privacy and AML policies across multi-jurisdiction business units.",
      ],
      sections: [
        {
          heading: "Managing High-Volume Supervisory Reviews",
          body: "Financial institutions generate millions of communications and customer onboarding records annually. Legacy manual sampling leaves blind spots, while uncalibrated keyword alerts overwhelm compliance officers.",
        },
        {
          heading: "Audit-Ready Evidentiary Governance",
          body: "Structured escalation workflows, standardized disposition codes, and continuous quality audits ensure financial services compliance teams meet strict regulatory deadlines without expanding internal payroll.",
        },
      ],
    },
  ];

  const categories = [
    "All",
    "CLM & Playbooks",
    "Legal AI",
    "Legal Operations",
    "Litigation & Automotive",
    "Compliance & Risk",
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <section
      id="blogs-feed"
      className="bg-[#f7f4ed] py-20 sm:py-28 border-b border-[#e8e4d8] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#072533]/60 block mb-2">
              Articles &amp; Practitioner Guides
            </span>
            <div className="w-12 h-1 bg-[#8ee0f5] rounded-full mb-4" />
            <h2 className="text-3xl sm:text-4xl font-black text-[#072533] tracking-tight">
              Latest from the M&amp;K Seed Blog
            </h2>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <div className="relative">
              <input
                id="blog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search CLM, AI, FINRA, Lemon Law..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#e8e4d8] text-sm text-[#072533] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#8ee0f5] shadow-xs"
              />
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-12 pb-4 border-b border-[#e8e4d8]">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? posts.length
                : posts.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-[#072533] text-white shadow-sm"
                    : "bg-white text-[#072533] hover:bg-white/80 border border-[#e8e4d8]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    isActive
                      ? "bg-white/20 text-[#8ee0f5]"
                      : "bg-[#f7f4ed] text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Blog Cards Grid */}
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#e8e4d8]">
            <p className="text-lg font-bold text-[#072533]">
              No matching articles found
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search filter or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 px-5 py-2 rounded-full bg-[#072533] text-white text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl p-7 border border-[#e8e4d8] hover:border-[#8ee0f5] shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#f7f4ed] text-[#072533] border border-[#e8e4d8]">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#072533] group-hover:text-[#0c445c] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-slate-400 font-medium">
                      {post.date}
                    </p>
                    <p className="text-xs font-semibold text-[#072533]">
                      {post.author}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#072533] group-hover:text-[#ea580c] transition-colors cursor-pointer"
                  >
                    <span>Read Article</span>
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-[#072533]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close article"
            >
              ✕
            </button>

            <span className="inline-block px-3 py-1 rounded-md text-xs font-bold bg-[#f7f4ed] text-[#072533] border border-[#e8e4d8] mb-3">
              {activePost.category}
            </span>

            <h3 className="text-2xl sm:text-3xl font-black text-[#072533] leading-snug pr-8">
              {activePost.title}
            </h3>

            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-500 pb-5 border-b border-slate-100">
              <span className="font-semibold text-[#072533]">
                {activePost.author}
              </span>
              <span>•</span>
              <span>{activePost.date}</span>
              <span>•</span>
              <span>{activePost.readTime}</span>
            </div>

            {/* Key Takeaways Box */}
            <div className="mt-6 bg-[#f7f4ed] rounded-2xl p-5 border border-[#e8e4d8]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#072533] mb-2.5">
                Key Takeaways
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                {activePost.keyTakeaways.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="mt-6 space-y-5">
              {activePost.sections.map((sec, idx) => (
                <div key={idx}>
                  <h4 className="text-base sm:text-lg font-bold text-[#072533] mb-1.5">
                    {sec.heading}
                  </h4>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Modal CTA */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-500">
                Want to apply these workflows within your legal department?
              </p>
              <Link
                href="/contact"
                className="px-6 py-2.5 rounded-full bg-[#072533] hover:bg-[#0c445c] text-white font-bold text-xs sm:text-sm transition-colors shadow-sm"
              >
                Speak with Our Practice Team →
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
