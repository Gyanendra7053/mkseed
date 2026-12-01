"use client";

import { useState } from "react";
import Link from "next/link";

export default function BlogsNewsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#072533] rounded-3xl p-8 sm:p-12 lg:p-14 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#8ee0f5]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8ee0f5] block">
                Stay Informed
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                Get LegalTech, CLM, and AI insights delivered to your inbox
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Monthly briefings for General Counsels, Legal Operations leaders, and compliance practitioners—zero spam, strictly actionable research.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="bg-white/10 border border-[#8ee0f5]/40 rounded-2xl p-5 text-center">
                  <p className="text-sm font-bold text-[#8ee0f5]">
                    ✓ Subscribed to M&amp;K Seed Insights
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Thank you! You will receive our next briefing directly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#8ee0f5]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#8ee0f5] hover:bg-[#a6eaf9] text-[#072533] font-bold text-sm transition-all cursor-pointer shrink-0"
                  >
                    Subscribe →
                  </button>
                </form>
              )}

              <div className="mt-4 text-xs text-slate-400 flex items-center justify-between flex-wrap gap-2">
                <span>Looking for tailored playbooks?</span>
                <Link
                  href="/contact"
                  className="text-[#8ee0f5] hover:underline font-semibold"
                >
                  Contact our advisory team →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
