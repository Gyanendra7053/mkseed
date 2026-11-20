export default function Help() {
  const steps = [
    {
      id: 1,
      title: "Access legal tech expertise",
      description:
        "Bring in legal, operational, and technology expertise to improve workflows, implement the right tools, and get more value from your existing legal tech ecosystem.",
      alignment: "left", // Card on left, Graphic on right
      graphic: (
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Layered pastel rounded backdrops */}
          <div className="absolute w-32 h-32 rounded-3xl bg-[#fed7aa]/50 -rotate-6 top-4 left-6" />
          <div className="absolute w-32 h-32 rounded-3xl bg-[#bae6fd]/60 rotate-6 bottom-4 right-6" />

          {/* Central legal tech document illustration */}
          <div className="relative z-10 flex items-center justify-center">
            {/* Document with ribbon seal */}
            <div className="w-24 h-28 bg-white rounded-xl shadow-lg border border-slate-200 p-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="h-2 bg-[#073c61] rounded w-3/4" />
                <div className="h-1.5 bg-slate-200 rounded w-full" />
                <div className="h-1.5 bg-slate-200 rounded w-4/5" />
                <div className="h-1.5 bg-slate-200 rounded w-full" />
                <div className="h-1.5 bg-slate-200 rounded w-2/3" />
              </div>
              <div className="flex items-center justify-end">
                {/* Certificate Ribbon Seal */}
                <div className="w-6 h-6 rounded-full bg-[#f7941d] flex items-center justify-center text-white text-[10px] shadow-sm">
                  ★
                </div>
              </div>
            </div>

            {/* Legal Tech Specialist Profile Badge */}
            <div className="absolute -bottom-2 -left-3 w-10 h-10 rounded-full bg-[#f7941d] text-white flex items-center justify-center shadow-md border-2 border-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "Scale legal support",
      description:
        "Add flexible legal capacity for high-volume work, major projects, workload spikes, or ongoing requirements without expanding permanent headcount.",
      alignment: "right", // Graphic on left, Card on right
      graphic: (
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Layered pastel rounded backdrops */}
          <div className="absolute w-32 h-32 rounded-3xl bg-[#fed7aa]/50 rotate-6 top-4 right-6" />
          <div className="absolute w-32 h-32 rounded-3xl bg-[#bae6fd]/60 -rotate-6 bottom-4 left-6" />

          {/* Scalable capacity server & speed illustration */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Top badges: Clock & Upward scale arrows */}
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-[#073c61] text-amber-300 flex items-center justify-center shadow-md">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="w-7 h-7 rounded-lg bg-[#f7941d] text-white flex items-center justify-center shadow-md">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                </svg>
              </div>
            </div>

            {/* Modular Capacity Infrastructure Block */}
            <div className="w-28 bg-[#073c61] text-white rounded-xl shadow-lg border border-slate-700 p-2.5 space-y-1.5">
              <div className="flex items-center justify-between pb-1 border-b border-white/10">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#f7941d]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[8px] font-bold text-sky-200">Scalable</span>
              </div>
              <div className="flex items-center justify-between text-[9px] pt-0.5">
                <span className="text-slate-300">Matter Stack</span>
                <span className="text-[#f7941d] font-bold">24/7</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "Free up in-house capacity",
      description:
        "Offload recurring, process-heavy tasks across contract lifecycle, compliance monitoring, and discovery so internal counsel can focus on high-value business goals.",
      alignment: "left", // Card on left, Graphic on right
      graphic: (
        <div className="relative w-48 h-48 flex items-center justify-center">
          <div className="absolute w-32 h-32 rounded-3xl bg-[#fed7aa]/50 -rotate-6 top-4 left-6" />
          <div className="absolute w-32 h-32 rounded-3xl bg-[#bae6fd]/60 rotate-6 bottom-4 right-6" />

          {/* Workflow velocity illustration */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-24 bg-white rounded-2xl shadow-lg border border-slate-200 p-3 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-full bg-[#f7941d]/15 text-[#f7941d] flex items-center justify-center mb-1.5">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-[10px] font-bold text-[#073c61] leading-tight">
                High Velocity
              </span>
              <span className="text-[8px] text-slate-500 font-medium">+60% Speed</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: "Human-in-the-loop AI delivery",
      description:
        "Combine trained domain-specific legal models with senior attorney oversight to ensure rapid execution without sacrificing accuracy, defensibility, or trust.",
      alignment: "right", // Graphic on left, Card on right
      graphic: (
        <div className="relative w-48 h-48 flex items-center justify-center">
          <div className="absolute w-32 h-32 rounded-3xl bg-[#fed7aa]/50 rotate-6 top-4 right-6" />
          <div className="absolute w-32 h-32 rounded-3xl bg-[#bae6fd]/60 -rotate-6 bottom-4 left-6" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-28 bg-[#073c61] text-white rounded-2xl shadow-lg border border-white/10 p-3 text-center">
              <div className="w-8 h-8 rounded-full bg-[#f7941d] text-white flex items-center justify-center mx-auto mb-1.5 shadow-sm">
                ✓
              </div>
              <div className="text-[10px] font-bold text-white">100% Oversight</div>
              <div className="text-[8px] text-sky-200 mt-0.5">Attorney Validated</div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-28 border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm sm:text-[15px] font-bold text-gray-700 tracking-wide block">
            How we help
          </span>
          <div className="w-12 h-1 bg-[#f7941d] rounded-full mx-auto mt-2 mb-4" />
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#0f172a] leading-[1.2]">
            More capacity, expertise, and flexibility for your legal function
          </h2>
        </div>

        {/* Central Vertical Timeline */}
        <div className="relative">
          {/* Vertical Spine (Center Line) */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-1 bg-[#073c61] -translate-x-1/2 hidden md:block"
            aria-hidden="true"
          />

          {/* Timeline Items */}
          <div className="space-y-16 sm:space-y-24">
            {steps.map((step) => {
              const isLeft = step.alignment === "left";

              return (
                <div
                  key={step.id}
                  className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0"
                >
                  {/* Left Side: Card (if left) or Graphic (if right) */}
                  <div
                    className={`w-full md:w-[45%] flex ${
                      isLeft ? "justify-end" : "justify-center md:justify-start"
                    }`}
                  >
                    {isLeft ? (
                      /* Warm Cream Card on Left */
                      <div className="bg-[#fffbf5] border border-amber-200/50 rounded-3xl p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-200 max-w-lg w-full">
                        <h3 className="text-xl sm:text-2xl font-black text-[#073c61] tracking-tight">
                          {step.title}
                        </h3>
                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3 font-normal">
                          {step.description}
                        </p>
                      </div>
                    ) : (
                      /* Graphic on Left */
                      <div className="flex justify-center w-full">
                        {step.graphic}
                      </div>
                    )}
                  </div>

                  {/* Center Node Dot on Spine */}
                  <div
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#073c61] border-4 border-white shadow-md z-10 items-center justify-center"
                    aria-hidden="true"
                  />

                  {/* Right Side: Graphic (if left) or Card (if right) */}
                  <div
                    className={`w-full md:w-[45%] flex ${
                      isLeft ? "justify-center md:justify-end" : "justify-start"
                    }`}
                  >
                    {!isLeft ? (
                      /* Warm Cream Card on Right */
                      <div className="bg-[#fffbf5] border border-amber-200/50 rounded-3xl p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-200 max-w-lg w-full">
                        <h3 className="text-xl sm:text-2xl font-black text-[#073c61] tracking-tight">
                          {step.title}
                        </h3>
                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3 font-normal">
                          {step.description}
                        </p>
                      </div>
                    ) : (
                      /* Graphic on Right */
                      <div className="flex justify-center w-full">
                        {step.graphic}
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
