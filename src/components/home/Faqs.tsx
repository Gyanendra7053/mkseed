"use client";

import { useState } from "react";

export default function Faqs() {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const toggleFaq = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const leftFaqs = [
    {
      id: 0,
      question: "What legal and compliance work does M&K Seed Global support?",
      answer:
        "M&K Seed Global handles high-volume, time-intensive legal work across the contract lifecycle (CLM implementation, data migration, AI contract review, NDA acceleration), compliance monitoring (FINRA surveillance, AML, data privacy, AI governance), litigation management, legal research, and enterprise legal technology implementation.",
    },
    {
      id: 1,
      question: "How does M&K Seed Global combine AI with attorney-led delivery?",
      answer:
        "We employ a hybrid human-in-the-loop delivery framework. Domain-trained legal AI models handle initial document ingestion, automated extraction, and triage, while our dedicated teams of seasoned attorneys rigorously review, redline, and validate all deliverables to ensure 100% legal precision and institutional defensibility.",
    },
    {
      id: 2,
      question: "Is M&K Seed Global an alternative legal service provider?",
      answer:
        "Yes, M&K Seed Global is a premier Alternative Legal Service Provider (ALSP) with 20+ years of experience. We provide scalable managed legal services, flexible virtual attorney capacity, and technology enablement to corporate in-house legal departments and law firms globally.",
    },
  ];

  const rightFaqs = [
    {
      id: 3,
      question: "How is M&K Seed Global different from other legal solutions providers?",
      answer:
        "Unlike pure legal tech software vendors that leave the heavy lifting to your internal team, or traditional law firms with expensive hourly billing, M&K Seed Global combines proprietary AI workflows with dedicated full-time attorney teams, predictable pricing models, and ISO 27001-certified security standards.",
    },
    {
      id: 4,
      question: "Can M&K Seed Global help improve how we manage contracts?",
      answer:
        "Yes. We support in-house teams across the entire contract lifecycle management (CLM) continuum—from legacy data extraction and CLM system configuration to automated playbook enforcement, high-speed NDA reviews, and continuous obligation tracking.",
    },
    {
      id: 5,
      question: "How does M&K Seed Global price its offerings?",
      answer:
        "We offer transparent, predictable pricing models tailored to your operational needs. Options include fixed-fee per document/contract, monthly managed service subscriptions, and dedicated project team staffing—typically delivering over 70% cost savings compared to traditional outside counsel rates.",
    },
  ];

  return (
    <section className="bg-[#f4efe2] py-20 sm:py-24 border-t border-[#e4dcc9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Eyebrow & Headline */}
        <div className="max-w-4xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#032635]/60 block">
            FAQs
          </span>
          {/* Cyan underline bar */}
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mt-2 mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#032635] leading-[1.2]">
            Common questions about working with M&amp;K Seed Global
          </h2>
        </div>

        {/* 2-Column FAQ Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-start">
          
          {/* Left Column (Items 0, 1, 2) */}
          <div className="space-y-4 sm:space-y-5">
            {leftFaqs.map((faq) => {
              const isOpen = openIndices.includes(faq.id);

              return (
                <div
                  key={faq.id}
                  onClick={() => toggleFaq(faq.id)}
                  className={`bg-white hover:bg-[#faf7ef] transition-all duration-200 border border-[#e4dcc9] shadow-xs cursor-pointer ${
                    isOpen ? "rounded-3xl p-6 sm:p-7 border-[#b4dff7]/80 shadow-md" : "rounded-full px-6 sm:px-7 py-4 sm:py-5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm sm:text-[15px] font-bold text-[#032635] leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-sm shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45 bg-[#b4dff7] text-[#032635]" : ""
                      }`}
                    >
                      +
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3.5 pt-3.5 border-t border-[#e4dcc9] text-sm sm:text-[14.5px] text-slate-600 leading-relaxed font-normal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column (Items 3, 4, 5) */}
          <div className="space-y-4 sm:space-y-5">
            {rightFaqs.map((faq) => {
              const isOpen = openIndices.includes(faq.id);

              return (
                <div
                  key={faq.id}
                  onClick={() => toggleFaq(faq.id)}
                  className={`bg-white hover:bg-[#faf7ef] transition-all duration-200 border border-[#e4dcc9] shadow-xs cursor-pointer ${
                    isOpen ? "rounded-3xl p-6 sm:p-7 border-[#b4dff7]/80 shadow-md" : "rounded-full px-6 sm:px-7 py-4 sm:py-5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm sm:text-[15px] font-bold text-[#032635] leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-sm shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45 bg-[#b4dff7] text-[#032635]" : ""
                      }`}
                    >
                      +
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3.5 pt-3.5 border-t border-[#e4dcc9] text-sm sm:text-[14.5px] text-slate-600 leading-relaxed font-normal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
