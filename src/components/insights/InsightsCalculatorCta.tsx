"use client";

import { useState } from "react";
import Link from "next/link";

export default function InsightsCalculatorCta() {
  const [ndaVolume, setNdaVolume] = useState<number>(150);

  // Estimations based on benchmark legal cost ($350/NDA via traditional outside counsel vs $95 via Mk Seed automated hybrid platform)
  const traditionalCost = ndaVolume * 350;
  const mkSeedCost = ndaVolume * 95;
  const annualSavings = traditionalCost - mkSeedCost;
  const hoursSaved = Math.round(ndaVolume * 2.5);

  return (
    <section id="calculator-section" className="bg-white py-20 sm:py-28 border-b border-[#e4dcc9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#032635] rounded-[32px] p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#b4dff7]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#b4dff7]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b4dff7] block">
                Interactive ROI Tool
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                NDA &amp; Routine Contract Cost Savings Calculator
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
                See how much time and outside legal spend your organization can recover each year by moving routine non-disclosure agreements and commercial review to Mk Seed&apos;s AI-assisted hybrid platform.
              </p>

              {/* Slider Input */}
              <div className="pt-4">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="nda-slider" className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Estimated Annual NDA / Contract Volume:
                  </label>
                  <span className="text-xl font-extrabold text-[#b4dff7]">
                    {ndaVolume} <span className="text-xs text-slate-300 font-normal">agreements/yr</span>
                  </span>
                </div>
                <input
                  id="nda-slider"
                  type="range"
                  min="20"
                  max="1000"
                  step="10"
                  value={ndaVolume}
                  onChange={(e) => setNdaVolume(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#b4dff7]"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>20 / year</span>
                  <span>500 / year</span>
                  <span>1,000+ / year</span>
                </div>
              </div>
            </div>

            {/* Right Calculator Results Box */}
            <div className="lg:col-span-6 bg-[#053347] border border-white/15 rounded-3xl p-6 sm:p-8 space-y-6 shadow-inner">
              <h3 className="text-base font-bold text-slate-200 uppercase tracking-wider border-b border-white/10 pb-3">
                Projected Annual Impact
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <p className="text-xs text-slate-400 font-medium">Estimated Annual Cost Savings</p>
                  <p className="text-2xl sm:text-3xl font-black text-[#b4dff7] mt-1">
                    ${annualSavings.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-emerald-400 font-semibold mt-0.5">~72% cost reduction</p>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <p className="text-xs text-slate-400 font-medium">Attorney Hours Saved</p>
                  <p className="text-2xl sm:text-3xl font-black text-white mt-1">
                    {hoursSaved.toLocaleString()} <span className="text-sm font-normal text-slate-400">hrs</span>
                  </p>
                  <p className="text-[11px] text-slate-300 font-medium mt-0.5">Refocused on core deals</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-400">
                  <p>✓ 100% attorney supervision</p>
                  <p>✓ Standardized 24-hr turnarounds</p>
                </div>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto text-center px-6 py-3 rounded-full bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] font-bold text-sm shadow-md transition-all active:scale-[0.98]"
                >
                  Request Full ROI Analysis →
                </Link>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
