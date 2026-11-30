import Link from "next/link";

export default function InsightsHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#072533] via-[#092f42] to-[#072533] text-white pt-16 sm:pt-24 pb-20 sm:pb-28 border-b border-white/10">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8ee0f5]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#f7941d]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider text-[#8ee0f5] uppercase mb-6">
            <span>Knowledge &amp; Thought Leadership</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
            Insights on legal operations, contract management, and applied AI
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Research, practitioner guides, case studies, and strategic perspectives examining the modern intersection of legal practice, workflow automation, and enterprise technology.
          </p>

          {/* Action Search / Filter Jump */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#articles-feed"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8ee0f5] hover:bg-[#a6eaf9] text-[#072533] font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.98]"
            >
              <span>Explore Latest Articles</span>
              <span>↓</span>
            </a>

            <a
              href="#calculator-section"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-white text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-all"
            >
              <span>NDA Cost Calculator</span>
              <span>↗</span>
            </a>
          </div>

        </div>

        {/* Featured Award Pill Banner */}
        <div className="mt-14 pt-8 border-t border-white/10 flex items-center gap-4 flex-wrap">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#8ee0f5]/20 text-[#8ee0f5] text-xs font-bold uppercase tracking-wider">
            ★ Industry Recognition
          </div>
          <span className="text-xs sm:text-sm text-slate-300 font-medium">
            M&amp;K Seed Global named <strong className="text-white">Contract Management Solution Provider of the Year</strong> at LegalTech Breakthrough Awards
          </span>
        </div>

      </div>
    </section>
  );
}
