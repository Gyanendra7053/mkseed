export default function Differentiators() {
  const points = [
    {
      title: "Advanced AI with human-in-the-loop oversight",
      description:
        "We combine advanced AI tools, legal workflow automation, and attorney-in-the-loop oversight, so every output is faster and legally accurate.",
      icon: (
        /* Brain / human-in-the-loop AI icon */
        <svg className="w-7 h-7 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      title: "Attorney-led, high quality delivery",
      description:
        "Our dedicated team of experienced attorneys supports each engagement to help ensure legally sound and consistent delivery.",
      icon: (
        /* Shield with checkmark icon */
        <svg className="w-7 h-7 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Structured for speed and scale",
      description:
        "Structured to deliver high-quality and quick turnaround work across urgent, high-volume legal tasks for legal departments and in-house legal teams.",
      icon: (
        /* Speedometer / scale gauge icon */
        <svg className="w-7 h-7 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      title: "Scalable and flexible service models",
      description:
        "Supporting both project-based engagements and ongoing managed legal services, with delivery models tailored to your business needs.",
      icon: (
        /* Scalable box / outward expand icon */
        <svg className="w-7 h-7 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
      ),
    },
    {
      title: "24/7 customer support",
      description:
        "Follow-the-sun customer support for anytime assistance, across the globe.",
      icon: (
        /* 24/7 headset or clock icon */
        <svg className="w-7 h-7 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-[#f7f4ed] py-20 sm:py-24 border-t border-[#e8e4d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Connected Visual Workflow Diagram (col-span-5) */}
          <div className="lg:col-span-5 space-y-10">
            {/* Eyebrow & Headline */}
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#072533]/60 block">
                Differentiators
              </span>
              <div className="w-12 h-1 bg-[#8ee0f5] rounded-full mt-2 mb-4" />

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#072533] leading-[1.2]">
                Legal expertise, technology, and delivery you can rely on
              </h2>
            </div>

            {/* Connected Visual Workflow Diagram */}
            <div className="relative p-2 sm:p-4 max-w-[440px]">
              {/* Dashed connector path */}
              <div
                className="pointer-events-none absolute inset-6 border-2 border-dashed border-cyan-300/60 rounded-3xl"
                aria-hidden="true"
              />

              <div className="space-y-6 relative z-10">
                
                {/* Top Row: Speed & scale + Quality delivery */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Card 1: Speed & scale */}
                  <div className="bg-[#072533] text-white rounded-2xl p-4 shadow-lg border border-white/10 relative">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold tracking-tight">Speed &amp; scale</span>
                      <svg className="w-4 h-4 text-[#8ee0f5]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
                      </svg>
                    </div>

                    {/* Progress bars & 24/7 badge */}
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#8ee0f5]" />
                        <div className="h-1.5 bg-cyan-200/50 rounded-full flex-1" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#8ee0f5]" />
                        <div className="h-1.5 bg-cyan-200/50 rounded-full w-2/3" />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                      <div className="w-6 h-6 rounded-full border border-cyan-400/80 flex items-center justify-center text-[9px] font-black text-cyan-300">
                        24/7
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="h-1 bg-cyan-200/70 rounded-full w-full" />
                        <div className="h-1 bg-cyan-200/70 rounded-full w-4/5" />
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Quality delivery */}
                  <div className="bg-[#072533] text-white rounded-2xl p-4 shadow-lg border border-white/10 relative">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold tracking-tight">Quality delivery</span>
                      <svg className="w-4 h-4 text-[#8ee0f5]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>

                    {/* Circular metrics */}
                    <div className="grid grid-cols-2 gap-2 mb-2 text-center">
                      <div className="bg-[#051d28] rounded-xl p-1.5 border border-cyan-400/20">
                        <span className="text-xs font-black text-white">98%</span>
                        <div className="text-[8px] text-cyan-200">Accuracy</div>
                      </div>
                      <div className="bg-[#051d28] rounded-xl p-1.5 border border-cyan-400/20">
                        <span className="text-xs font-black text-[#8ee0f5]">92%</span>
                        <div className="text-[8px] text-cyan-100/70">Efficiency</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 text-cyan-200 text-xs">
                      <span className="text-[10px] font-semibold text-emerald-300">✓ Audited</span>
                      <span className="text-[#8ee0f5]">💡 95%</span>
                    </div>
                  </div>
                </div>

                {/* Card 3: Attorney + AI oversight (Bottom Card) */}
                <div className="bg-white border border-[#8ee0f5]/60 rounded-2xl p-4 sm:p-5 shadow-md relative">
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#072533] text-white flex items-center justify-center text-[10px] font-bold">
                        ✓
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-[#072533]">
                        Attorney + AI oversight
                      </span>
                    </div>
                    {/* AI Brain / chip icon */}
                    <svg className="w-5 h-5 text-[#072533]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2a2 2 0 012 2v1h2a2 2 0 012 2v2h1a2 2 0 012 2v2a2 2 0 01-2 2h-1v2a2 2 0 01-2 2h-2v1a2 2 0 01-2 2h-2a2 2 0 01-2-2v-1H7a2 2 0 01-2-2v-2H4a2 2 0 01-2-2v-2a2 2 0 012-2h1V7a2 2 0 012-2h2V4a2 2 0 012-2h2zm-2 5a1 1 0 00-1 1v8a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1h-4z" />
                    </svg>
                  </div>

                  {/* Tablet Interface Preview */}
                  <div className="bg-[#072533] rounded-xl p-3 text-white border border-white/10 shadow-inner">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[10px]">
                      <span className="text-slate-400">Matter Review Terminal</span>
                      <span className="text-cyan-400 font-semibold">Live Pipeline</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-around py-1 text-center">
                      <div>
                        <div className="text-[10px] text-cyan-200">Legal AI</div>
                        <div className="text-xs font-bold text-[#8ee0f5]">Analyzed</div>
                      </div>
                      <div className="text-slate-500 font-bold">➔</div>
                      <div>
                        <div className="text-[10px] text-cyan-200">Senior Attorney</div>
                        <div className="text-xs font-bold text-emerald-400">Approved</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: 5 Differentiator Points (col-span-7) */}
          <div className="lg:col-span-7 space-y-7">
            {points.map((point) => (
              <div key={point.title} className="flex items-start gap-4 sm:gap-5 group">
                {/* Rounded Square Cyan Bordered Icon */}
                <div className="w-14 h-14 rounded-2xl border-2 border-[#8ee0f5] bg-white flex items-center justify-center p-2.5 shrink-0 shadow-xs group-hover:bg-[#8ee0f5]/10 group-hover:scale-105 transition-all duration-200">
                  {point.icon}
                </div>

                {/* Text Content */}
                <div>
                  <h3 className="text-lg sm:text-[19px] font-bold text-[#072533] leading-snug group-hover:text-[#0b4863] transition-colors">
                    {point.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 mt-1 leading-relaxed font-normal max-w-xl">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
