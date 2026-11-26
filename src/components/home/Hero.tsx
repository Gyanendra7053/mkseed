import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const pillars = [
    {
      title: "Specialised Expertise",
      desc: "Domain-led, solution-focused teams",
      icon: (
        <svg className="w-5 h-5 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017a2 2 0 01-1.414-.586l-4.243-4.243a2 2 0 010-2.828l1.414-1.414a2 2 0 012.828 0L11 13.172V4a2 2 0 114 0v6z" />
        </svg>
      ),
    },
    {
      title: "Scalable Delivery",
      desc: "Built for efficiency and flexibility",
      icon: (
        <svg className="w-5 h-5 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      title: "Quality & Compliance",
      desc: "Robust processes and governance",
      icon: (
        <svg className="w-5 h-5 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Global Perspective",
      desc: "Serving clients across markets",
      icon: (
        <svg className="w-5 h-5 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#072533] via-[#082b3b] to-[#072533] text-white">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute top-10 left-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"
        aria-hidden="true"
      />

      {/* Main Hero Grid */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Eyebrow, Main Heading, Subtitle & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center z-10">
            {/* Eyebrow */}
            <span className="text-xs sm:text-[13px] font-bold tracking-[0.2em] text-[#8ee0f5] uppercase mb-4 block">
              PROFESSIONAL EXPERTISE. GLOBAL DELIVERY.
            </span>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-extrabold tracking-tight leading-[1.15] text-white">
              Enabling businesses with expertise, precision and dependable execution.
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#b3cbd8] max-w-xl font-normal">
              A global delivery partner providing specialised legal and business support services with a focus on quality, efficiency and scale.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#services"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#8ee0f5] hover:bg-[#a6eaf9] text-[#072533] font-bold text-sm sm:text-[15px] shadow-lg shadow-cyan-950/20 transition-all active:scale-[0.98]"
              >
                <span>Explore Our Services</span>
                <span className="text-base leading-none">→</span>
              </Link>

              <Link
                href="#about"
                className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/40 hover:border-white hover:bg-white/5 text-white font-medium text-sm sm:text-[15px] transition-all"
              >
                About M&amp;K Seed Global
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Architectural Curve Image */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full aspect-[16/10] lg:aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <Image
                src="/images/hero-building.jpg"
                alt="Modern architectural curves of M&K Seed Global delivery center"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#072533]/40 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Feature Strip / 4 Pillars Bar */}
      <div className="border-t border-white/10 bg-[#051d28]/95 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x divide-white/10">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex items-center gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="p-2 rounded-lg bg-white/5 border border-white/10 shrink-0">
                  {pillar.icon}
                </div>
                <div>
                  <div className="text-sm font-bold text-white tracking-wide">
                    {pillar.title}
                  </div>
                  <div className="text-xs text-[#9bb5c4] mt-0.5">
                    {pillar.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
