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
      question: "What legal and compliance work does LegalEase Solutions support?",
      answer:
        "LegalEase Solutions handles high-volume, time-intensive legal work across the contract lifecycle (CLM implementation, data migration, AI contract review, NDA acceleration), compliance monitoring (FINRA surveillance, AML, data privacy, AI governance), litigation management, legal research, and enterprise legal technology implementation.",
    },
    {
      id: 1,
      question: "How does LegalEase Solutions combine AI with attorney-led delivery?",
      answer:
        "We employ a hybrid human-in-the-loop delivery framework. Domain-trained legal AI models handle initial document ingestion, automated extraction, and triage, while our dedicated teams of seasoned attorneys rigorously review, redline, and validate all deliverables to ensure 100% legal precision and institutional defensibility.",
    },
    {
      id: 2,
      question: "Is LegalEase Solutions an alternative legal service provider?",
      answer:
        "Yes, LegalEase Solutions is a premier Alternative Legal Service Provider (ALSP) with 20+ years of experience. We provide scalable managed legal services, flexible virtual attorney capacity, and technology enablement to corporate in-house legal departments and law firms globally.",
    },
  ];

  const rightFaqs = [
    {
      id: 3,
      question: "How is LegalEase Solutions different from other legal solutions providers?",
      answer:
        "Unlike pure legal tech software vendors that leave the heavy lifting to your internal team, or traditional law firms with expensive hourly billing, LegalEase combines proprietary AI workflows with dedicated full-time attorney teams, predictable pricing models, and ISO 27001-certified security standards.",
    },
    {
      id: 4,
      question: "Can LegalEase Solutions help improve how we manage contracts?",
      answer:
        "Yes. We support in-house teams across the entire contract lifecycle management (CLM) continuum—from legacy data extraction and CLM system configuration to automated playbook enforcement, high-speed NDA reviews, and continuous obligation tracking.",
    },
    {
      id: 5,
      question: "How does LegalEase Solutions price its offerings?",
      answer:
        "We offer transparent, predictable pricing models tailored to your operational needs. Options include fixed-fee per document/contract, monthly managed service subscriptions, and dedicated project team staffing—typically delivering over 70% cost savings compared to traditional outside counsel rates.",
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Eyebrow & Headline */}
        <div className="max-w-4xl mb-12">
          <span className="text-sm sm:text-[15px] font-bold text-gray-700 tracking-wide block">
            FAQs
          </span>
          {/* Orange underline bar */}
          <div className="w-12 h-1 bg-[#f7941d] rounded-full mt-2 mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#0f172a] leading-[1.2]">
            Common questions about working with LegalEase Solutions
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
                  className={`bg-[#f0f5fa] hover:bg-[#e4eff8] transition-all duration-200 border border-slate-200/50 shadow-xs cursor-pointer ${
                    isOpen ? "rounded-3xl p-6 sm:p-7" : "rounded-full px-6 sm:px-7 py-4 sm:py-5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm sm:text-[15px] font-bold text-[#073c61] leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-700 font-bold text-sm shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45 bg-[#f7941d] text-white" : ""
                      }`}
                    >
                      +
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3.5 pt-3.5 border-t border-slate-300/40 text-sm sm:text-[14.5px] text-slate-600 leading-relaxed font-normal">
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
                  className={`bg-[#f0f5fa] hover:bg-[#e4eff8] transition-all duration-200 border border-slate-200/50 shadow-xs cursor-pointer ${
                    isOpen ? "rounded-3xl p-6 sm:p-7" : "rounded-full px-6 sm:px-7 py-4 sm:py-5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm sm:text-[15px] font-bold text-[#073c61] leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-700 font-bold text-sm shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-45 bg-[#f7941d] text-white" : ""
                      }`}
                    >
                      +
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3.5 pt-3.5 border-t border-slate-300/40 text-sm sm:text-[14.5px] text-slate-600 leading-relaxed font-normal">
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
