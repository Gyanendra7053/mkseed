import Image from "next/image";
import Link from "next/link";
import TrustBadges from "./TrustBadges";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#073c61] via-[#063556] to-[#052b47] text-white pt-10 pb-20 lg:pt-14 lg:pb-28">
      {/* Decorative Slanted Floating Capsules */}
      <div
        className="pointer-events-none absolute -top-8 right-24 w-32 h-9 rounded-full bg-[#f7941d] -rotate-45 opacity-85 shadow-lg blur-[0.4px] animate-float-slow hidden md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-40 right-10 w-28 h-8 rounded-full bg-[#f7941d] -rotate-35 opacity-90 shadow-lg blur-[0.4px] animate-float-delayed hidden lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-72 right-1/3 w-20 h-6 rounded-full bg-[#d98328] -rotate-45 opacity-75 shadow-md blur-[0.4px] hidden lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 right-12 w-36 h-9 rounded-full bg-[#f7941d] -rotate-30 opacity-90 shadow-xl blur-[0.4px] animate-float-slow hidden md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-28 left-1/3 w-20 h-6 rounded-full bg-[#c97c27] -rotate-35 opacity-70 blur-[0.4px] hidden md:block"
        aria-hidden="true"
      />

      {/* Subtle radial glow accents */}
      <div
        className="pointer-events-none absolute top-1/4 right-1/4 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Badges, Headline, Description & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center z-10">
            {/* Accreditation & Award Badges */}
            <TrustBadges />

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.12] text-white">
              A legal solutions provider combining{" "}
              <span className="text-[#f7941d]">AI &amp; attorney</span>{" "}
              oversight
            </h1>

            {/* Subtitle / Description */}
            <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-[#c7dded] max-w-2xl font-normal">
              LegalEase Solutions handles high-volume, time-intensive legal work
              across the contract lifecycle, legal operations, litigation, and
              legal technology implementation. We help in-house legal teams improve
              turnaround, control costs, and free up legal capacity for higher-value
              strategic priorities.
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* White Pill Button */}
              <Link
                href="#case-studies"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-[#063556] font-bold text-sm sm:text-[15px] hover:bg-slate-100 hover:shadow-lg transition-all active:scale-[0.98] text-center"
              >
                Read our success stories
              </Link>

              {/* Orange Pill Button with circular arrow badge */}
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-[#f7941d] hover:bg-[#e08212] text-white font-bold text-sm sm:text-[15px] shadow-lg hover:shadow-orange-500/25 transition-all active:scale-[0.98]"
              >
                <span>Talk to our legal expert</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#f7941d] flex items-center justify-center text-sm font-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shadow-sm">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Visual, Woman Portrait & Floating Stat Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0">
            {/* Central Woman Corporate Portrait */}
            <div className="relative w-full max-w-[480px] aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#062c47]">
              <Image
                src="/images/hero-woman.jpg"
                alt="Smiling professional businesswoman reviewing legal contracts on a digital tablet with AI and attorney oversight"
                fill
                priority
                className="object-cover object-top scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
              />

              {/* Gentle bottom and corner vignette gradient */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052b47]/90 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Floating Card 1: Top-Left (Contracts Reviewed) */}
            <div className="absolute -top-4 -left-4 sm:-left-8 z-20 animate-float-slow">
              {/* Top Tag */}
              <div className="inline-block bg-[#092d47]/90 backdrop-blur-md px-3.5 py-1 rounded-t-xl border-t border-x border-white/20 text-[11px] font-semibold text-[#a5d0f2] shadow-sm">
                Attorney + AI oversight
              </div>
              {/* Stat Body */}
              <div className="bg-[#052438]/90 backdrop-blur-md border border-white/20 rounded-2xl rounded-tl-none p-4 sm:p-5 shadow-2xl min-w-[160px] sm:min-w-[180px]">
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  1M+
                </div>
                <div className="text-xs sm:text-[13px] font-medium text-sky-200 mt-0.5">
                  Contracts reviewed
                </div>
              </div>
            </div>

            {/* Floating Card 2: Bottom-Right (Years Legacy) */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 z-20 animate-float-delayed">
              {/* Amber border glassmorphic card */}
              <div className="relative bg-[#092233]/90 backdrop-blur-md border border-[#e5a242]/60 rounded-2xl p-4 sm:p-5 shadow-2xl min-w-[170px] sm:min-w-[190px]">
                {/* Circular Orange Check Badge */}
                <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-[#f7941d] text-white flex items-center justify-center font-black text-xs shadow-md border-2 border-[#092233]">
                  ✓
                </div>

                {/* Background subtle legal keywords watermark */}
                <div className="flex flex-wrap gap-1.5 mb-2 opacity-60">
                  <span className="text-[8px] font-semibold tracking-wider text-amber-200/80 bg-amber-500/10 px-1.5 py-0.5 rounded">
                    Virtual Attorney
                  </span>
                  <span className="text-[8px] font-medium text-amber-200/70">
                    CLM
                  </span>
                  <span className="text-[8px] font-medium text-amber-200/70">
                    Compliance
                  </span>
                </div>

                {/* Stat Display */}
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  20+
                </div>
                <div className="text-xs sm:text-[13px] font-medium text-amber-200/90 mt-0.5">
                  Years legacy
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
