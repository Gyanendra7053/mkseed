import Link from "next/link";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#072533] via-[#092f42] to-[#072533] text-white pt-16 sm:pt-24 pb-20 sm:pb-28 border-b border-white/10">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8ee0f5]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#f7941d]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider text-[#8ee0f5] uppercase mb-6">
            <span>Specialised Services &amp; Applied AI</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
            End-to-end legal solutions built for scale, speed, and precision
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Empowering corporate legal departments, global law firms, and private equity leaders with scalable delivery across contract lifecycle management, legal operations, compliance, and custom legal AI.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#service-pillars"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8ee0f5] hover:bg-[#a6eaf9] text-[#072533] font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.98]"
            >
              <span>Explore All Services</span>
              <span>↓</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-white text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-all"
            >
              <span>Schedule a Consultation</span>
              <span>→</span>
            </Link>
          </div>

        </div>

        {/* 4 Pillars Summary Strip */}
        <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#8ee0f5]">60%+</p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Faster contract turnaround</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#8ee0f5]">100%</p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Supervised attorney review</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#8ee0f5]">2x</p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Predictable cost reduction</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#8ee0f5]">SOC 2</p>
            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">Enterprise-grade security</p>
          </div>
        </div>

      </div>
    </section>
  );
}
