import Link from "next/link";

export default function BlogsHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#032635] via-[#053347] to-[#032635] text-white pt-16 sm:pt-24 pb-20 sm:pb-28 border-b border-white/10">
      {/* Ambient glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#b4dff7]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#b4dff7]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider text-[#b4dff7] uppercase">
              <span>M&amp;K Seed Journal &amp; LegalTech Blog</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12] text-white">
              Practical perspectives on Legal AI, CLM, and modern legal operations
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              In-depth practitioner guides, contract playbook strategies, automotive litigation insights, and regulatory compliance updates from our legal and technology teams.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#blogs-feed"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.98]"
              >
                <span>Browse All Articles</span>
                <span>↓</span>
              </a>

              <Link
                href="/insights"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-white text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-all"
              >
                <span>View Research &amp; ROI Tools</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Right Featured Editorial Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#053347] border border-white/15 rounded-3xl p-7 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#b4dff7]/15 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold bg-[#b4dff7]/20 text-[#b4dff7] uppercase tracking-wider">
                  Featured Guide
                </span>
                <span className="text-xs text-slate-400 font-medium">8 min read</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                How to Implement CLM: A Step-by-Step Guide for Legal Teams
              </h2>

              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                A complete operational blueprint covering workflow design, legacy contract data migration, system integrations, user adoption, and post-launch playbook optimization.
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">CLM Advisory Practice</p>
                  <p className="text-[11px] text-slate-400">November 2026</p>
                </div>
                <a
                  href="#blogs-feed"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#b4dff7] hover:text-white transition-colors"
                >
                  <span>Read Article</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
