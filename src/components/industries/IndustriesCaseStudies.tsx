import Link from "next/link";

export default function IndustriesCaseStudies() {
  const cases = [
    {
      industry: "Automotive OEM",
      title: "Streamlining 450+ Annual Warranty & Lemon Law Matters",
      metrics: "55% faster turnaround • $2.4M saved in outside counsel spend",
      overview:
        "A major automotive manufacturer faced recurring warranty claims across 30+ states. By deploying a dedicated Mk Seed virtual litigation pod with automated pleadings drafting and discovery response playbooks, the legal department standardized defensive posture while slashing cycle times.",
      tag: "Automotive Litigation",
    },
    {
      industry: "Private Equity",
      title: "Fast-Track M&A Contract Abstraction Across 1,200+ Agreements",
      metrics: "Completed in 18 days • 100% attorney verified",
      overview:
        "In a high-stakes multi-billion acquisition, the acquiring PE sponsor required rapid identification of change-of-control triggers, non-compete clauses, and indemnification caps across multiple business units. Mk Seed's hybrid AI extraction and attorney review team delivered airtight analysis ahead of schedule.",
      tag: "M&A Due Diligence",
    },
    {
      industry: "Enterprise SaaS",
      title: "Scaling Sales Contract Velocity Across 4 Global Regions",
      metrics: "4x increase in quarterly deal closures • Zero deal slippage",
      overview:
        "A rapidly expanding B2B SaaS provider was bottlenecked by customer paper redlines. Mk Seed embedded dedicated commercial contract attorneys who operated across US, European, and APAC time zones to redline and negotiate enterprise agreements within 24-hour SLAs.",
      tag: "Commercial Contracts",
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-28 border-b border-[#e4dcc9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#032635]/60 block mb-2">
            Proven Sector Results
          </span>
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mb-4" />
          <h2 className="text-3xl sm:text-4xl font-black text-[#032635] tracking-tight">
            How we solve industry-defining legal bottlenecks
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed font-normal">
            Real outcomes delivered for corporate legal departments, private equity firms, and global enterprises.
          </p>
        </div>

        {/* 3 Case Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <div
              key={i}
              className="bg-[#f4efe2] rounded-3xl p-8 border border-[#e4dcc9] hover:border-[#b4dff7] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#032635] text-[#b4dff7] inline-block mb-4">
                  {c.industry}
                </span>
                <h3 className="text-xl font-bold text-[#032635] leading-snug mb-2">
                  {c.title}
                </h3>
                <div className="py-2.5 px-3.5 rounded-xl bg-white border border-[#e4dcc9] mb-4">
                  <p className="text-xs font-extrabold text-[#08435c]">{c.metrics}</p>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {c.overview}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#e4dcc9]/80 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">{c.tag}</span>
                <Link
                  href="/contact"
                  className="text-xs font-bold text-[#032635] hover:text-[#08435c] transition-colors"
                >
                  Request Case Study →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Banner */}
        <div className="mt-16 bg-[#032635] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b4dff7] block mb-2">
              Industry Playbooks
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Looking for custom industry benchmarks and workflows?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base mt-2 font-normal">
              Schedule a technical briefing with our industry practice leaders to explore battle-tested playbooks for your sector.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] font-bold text-sm sm:text-base shadow-md transition-all active:scale-[0.98]"
            >
              <span>Schedule Sector Briefing</span>
              <span>→</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
