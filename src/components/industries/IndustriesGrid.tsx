import Link from "next/link";

export default function IndustriesGrid() {
  const industries = [
    {
      id: "automotive",
      title: "Automotive & Manufacturing",
      subtitle: "Supplier networks, recurring warranty claims & multi-jurisdiction litigation",
      description:
        "Manage complex Tier-1/Tier-2 supplier agreements, defense portfolios for recurring warranty claims, and multi-state class action discovery with structured defensibility.",
      highlights: [
        "High-volume warranty & lemon law claims defense workflows",
        "Supply chain master agreement redlining and price adjustments",
        "Multi-jurisdiction discovery responses and document review",
      ],
      icon: (
        <svg className="w-7 h-7 text-[#032635]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 17a2 2 0 100-4 2 2 0 000 4zM16 17a2 2 0 100-4 2 2 0 000 4z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h18l-1.5-6.5a2 2 0 00-1.95-1.5H6.45a2 2 0 00-1.95 1.5L3 13z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 13v4a2 2 0 002 2h14a2 2 0 002-2v-4" />
        </svg>
      ),
    },
    {
      id: "private-equity",
      title: "Private Equity & Investment Banking",
      subtitle: "Accelerate deal cycles, automated NDAs & post-close portfolio integration",
      description:
        "Fast-moving deal teams need instantaneous contract review and thorough due diligence. We deploy AI-powered NDA platforms and structured M&A due diligence extraction teams.",
      highlights: [
        "AI-powered NDA automation platform for rapid deal execution",
        "Pre-close M&A contract due diligence & risk abstraction",
        "Portfolio company contract migrations and playbook rollouts",
      ],
      icon: (
        <svg className="w-7 h-7 text-[#032635]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: "technology",
      title: "Technology & SaaS",
      subtitle: "High-velocity commercial deals, customer paper redlines & privacy compliance",
      description:
        "Scale your enterprise software sales motions without overwhelming in-house counsel. We handle standard and third-party SaaS contracts, DPAs, and intellectual property terms under strict SLAs.",
      highlights: [
        "Rapid enterprise customer paper redlining and negotiation",
        "GDPR, CCPA/CPRA Data Processing Addendum (DPA) harmonization",
        "Open-source license compliance and IP asset audits",
      ],
      icon: (
        <svg className="w-7 h-7 text-[#032635]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: "healthcare",
      title: "Healthcare & Life Sciences",
      subtitle: "Regulatory scrutiny, clinical trial agreements & procurement compliance",
      description:
        "Navigate strict statutory mandates and compliance regimes. We support healthcare networks, biotech innovators, and pharmaceuticals with clinical agreements, vendor oversight, and HIPAA frameworks.",
      highlights: [
        "Clinical Trial Agreements (CTAs) and CRO contracts",
        "HIPAA data privacy auditing and business associate agreements (BAAs)",
        "Hospital procurement and medical device vendor contracts",
      ],
      icon: (
        <svg className="w-7 h-7 text-[#032635]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      id: "financial-services",
      title: "Banking & Financial Services",
      subtitle: "FINRA supervisory oversight, AML screening & loan syndications",
      description:
        "Meet stringent SEC and FINRA regulatory frameworks with zero compliance drift. We provide automated communications surveillance, anti-money laundering controls, and complex financial contract reviews.",
      highlights: [
        "FINRA broker-dealer electronic communications surveillance",
        "Automated AML & sanctions screening with full evidentiary logs",
        "Syndicated credit agreements, ISDA Master agreements, and derivatives terms",
      ],
      icon: (
        <svg className="w-7 h-7 text-[#032635]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      id: "energy",
      title: "Energy & Infrastructure",
      subtitle: "EPC contracting, environmental compliance & land governance",
      description:
        "Manage capital-intensive project lifecycles, joint operating ventures, and complex statutory environmental mandates across engineering, procurement, and construction ecosystems.",
      highlights: [
        "Engineering, Procurement & Construction (EPC) agreement redlining",
        "Joint venture governance and multi-party liability allocations",
        "Environmental statutory compliance monitoring and easement audits",
      ],
      icon: (
        <svg className="w-7 h-7 text-[#032635]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="industries-list" className="bg-[#f4efe2] py-20 sm:py-28 border-b border-[#e4dcc9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-4xl mb-14 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#032635]/60 block mb-2">
            Target Sectors
          </span>
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#032635] tracking-tight leading-[1.18]">
            Built to handle the distinct legal demands of your sector
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Whether managing thousands of recurring warranty claims or navigating multi-party private equity transactions, our teams deliver specialized execution.
          </p>
        </div>

        {/* 6 Industry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {industries.map((ind) => (
            <div
              key={ind.id}
              className="bg-white rounded-3xl p-7 sm:p-8 border border-[#e4dcc9] hover:border-[#b4dff7] shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-[#f4efe2] flex items-center justify-center mb-6 group-hover:bg-[#b4dff7]/20 group-hover:scale-105 transition-all">
                  {ind.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#032635] leading-snug">
                  {ind.title}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#08435c] mt-1 mb-3">
                  {ind.subtitle}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {ind.description}
                </p>

                {/* Highlights List */}
                <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Core Solutions:
                  </span>
                  {ind.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="text-[#b4dff7] font-black">✓</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Link */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#032635] group-hover:text-[#08435c] transition-colors"
                >
                  <span>Industry Consultation</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
                <span className="text-xs font-bold text-slate-400">Sector Specialist</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
