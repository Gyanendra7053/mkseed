"use client";

import Link from "next/link";
import Image from "next/image";

export default function CareersHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f8fafc] via-[#f7f4ed]/50 to-[#f8fafc] pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2">
              <span className="text-[#ea580c] font-bold text-sm sm:text-base tracking-wide">
                We&apos;re hiring!
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#072533] leading-[1.12] tracking-tight">
              Careers at <br className="hidden sm:inline" />
              <span className="text-[#072533]">Mk Seed Solutions</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl font-normal">
              Build your career at the intersection of legal expertise, technology,
              and AI. Join a team that&apos;s growing, evolving, and shaping how
              legal work gets done.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#why-mkseed"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#072533] hover:bg-[#0c445c] text-white font-semibold text-sm sm:text-base shadow-md transition-all active:scale-[0.98]"
              >
                <span>Why join us</span>
                <span className="text-xs">↓</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 hover:border-[#072533] text-[#072533] font-semibold text-sm sm:text-base bg-white/80 hover:bg-white transition-all shadow-xs"
              >
                <span>Get in touch</span>
                <span className="text-xs">→</span>
              </Link>
            </div>

            {/* Quick stats / highlights */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/80 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#072533]">20+ yrs</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Industry legacy</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#072533]">Global</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Client delivery</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#ea580c]">Hybrid</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">&amp; remote roles</p>
              </div>
            </div>
          </div>

          {/* Right Visual Column (Team photo matching mockup) */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            
            {/* Background ambient glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#8ee0f5]/20 to-[#f7941d]/15 rounded-3xl blur-2xl -z-10" />

            {/* Floating decorative pills matching screenshot */}
            <div className="pointer-events-none absolute -top-4 right-16 w-10 h-4 bg-[#1e3a5f] rounded-full rotate-[-25deg] shadow-sm z-10" />
            <div className="pointer-events-none absolute top-12 left-4 w-7 h-3 bg-[#f7941d] rounded-full rotate-[35deg] shadow-xs z-10" />
            <div className="pointer-events-none absolute bottom-8 -left-3 w-8 h-4 bg-[#f7941d] rounded-full rotate-[-30deg] shadow-xs z-10" />

            {/* Team Image Container */}
            <div className="relative w-full max-w-[460px] aspect-[16/11] rounded-2xl overflow-hidden shadow-xl border border-white/60 bg-white">
              <Image
                src="/images/careers-team.jpg"
                alt="Mk Seed Solutions Team"
                fill
                priority
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#072533]/40 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-3 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2.5 flex items-center justify-between border border-white/40 shadow-xs">
                <div>
                  <p className="text-xs font-bold text-[#072533]">Diverse, collaborative teams</p>
                  <p className="text-[11px] text-slate-500">Legal, Operations &amp; AI specialists</p>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#8ee0f5]/30 text-[#072533]">
                  Growing Fast
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
