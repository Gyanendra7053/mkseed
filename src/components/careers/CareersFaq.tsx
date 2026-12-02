"use client";

import { useState } from "react";

export default function CareersFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "What types of roles does Mk Seed Solutions hire for?",
      a: "We hire across multiple disciplines including Commercial Contracts Attorneys, Legal Operations Specialists, Contract Lifecycle Management (CLM) Practitioners, Compliance & Regulatory Analysts, AI Prompt & NLP Engineers, and Full-Stack Developers.",
    },
    {
      q: "What experience levels do you hire?",
      a: "We recruit at all experience levels—from junior specialists and law graduates eager to build cutting-edge careers in legal technology, to mid-level contract managers and seasoned senior directors leading enterprise engagements.",
    },
    {
      q: "How do I apply for a position?",
      a: "You can submit your resume and cover letter directly to our talent acquisition team at careers@mkseed.com or get in touch through our contact page with your areas of expertise.",
    },
    {
      q: "What can I expect during the hiring process?",
      a: "Our process is structured, transparent, and respectful of your time. It typically includes an initial recruiter conversation, an in-depth role interview with the practice lead, a practical workflow or technical case assessment, and a final values & culture conversation.",
    },
    {
      q: "Do you offer remote or hybrid work opportunities?",
      a: "Yes! Depending on client engagement requirements and team needs, many of our positions offer flexible hybrid arrangements or full remote work options across our global delivery centers.",
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="bg-white py-16 sm:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Headline matching mockup */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600 block mb-2">
            FAQs
          </span>
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#032635] leading-[1.2]">
            Have questions? We&apos;ve got answers.
          </h2>
        </div>

        {/* 2-Column Accordion Layout matching mockup screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
          
          {/* Column 1 (Items 0, 2, 4) */}
          <div className="space-y-4">
            {[0, 2, 4].map((idx) => {
              const item = faqs[idx];
              if (!item) return null;
              const isOpen = openIdx === idx;

              return (
                <div
                  key={idx}
                  className={`border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "rounded-2xl border-slate-300 bg-[#f4efe2] shadow-sm"
                      : "rounded-full border-slate-200 bg-[#f4efe2] hover:bg-[#ebe4d2]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left py-4 px-6 sm:px-7 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-[#032635] leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 text-slate-700 text-sm font-bold shadow-xs transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[#032635] bg-[#b4dff7]" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 mt-1">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Column 2 (Items 1, 3) */}
          <div className="space-y-4">
            {[1, 3].map((idx) => {
              const item = faqs[idx];
              if (!item) return null;
              const isOpen = openIdx === idx;

              return (
                <div
                  key={idx}
                  className={`border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "rounded-2xl border-slate-300 bg-[#f4efe2] shadow-sm"
                      : "rounded-full border-slate-200 bg-[#f4efe2] hover:bg-[#ebe4d2]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left py-4 px-6 sm:px-7 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-[#032635] leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 text-slate-700 text-sm font-bold shadow-xs transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[#032635] bg-[#b4dff7]" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 mt-1">
                      {item.a}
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
