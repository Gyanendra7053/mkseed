import React from "react";

export default function CareersValues() {
  const topRow = [
    {
      title: "Trust",
      description:
        "We earn confidence by taking ownership, staying accountable, and following through on the commitments people rely on.",
      icon: (
        <svg
          className="w-6 h-6 text-[#ea580c]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* People head profiles outline */}
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: "Clarity",
      description:
        "We make communication simple, transparent, and useful, so clients, colleagues, and communities can move forward with confidence.",
      icon: (
        <svg
          className="w-6 h-6 text-[#ea580c]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Shield with checkmark */}
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
  ];

  const bottomRow = [
    {
      title: "Integrity",
      description:
        "We choose what is right with empathy, ethics, and care, especially when the details matter and the stakes are high.",
      icon: (
        <svg
          className="w-6 h-6 text-[#ea580c]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Gauge / speedometer */}
          <path d="M12 14v-4" />
          <path d="M3.34 19a10 10 0 1 1 17.32 0" />
        </svg>
      ),
    },
    {
      title: "Responsiveness",
      description:
        "We stay close to people, priorities, and changing needs, working collaboratively and adapting without losing focus.",
      icon: (
        <svg
          className="w-6 h-6 text-[#ea580c]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Expand icon in square */}
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="m15 9-6 6" />
          <path d="M9 9h6v6" />
        </svg>
      ),
    },
    {
      title: "Empowerment",
      description:
        "We support people with knowledge, encouragement, and opportunity, helping them contribute meaningfully and grow with confidence.",
      icon: (
        <svg
          className="w-6 h-6 text-[#ea580c]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* 24/7 or Growth leaf/badge */}
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-[#edf4fa] py-16 sm:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Headline */}
        <div className="max-w-4xl mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600 block mb-2">
            Values and philosophy
          </span>
          <div className="w-12 h-1 bg-[#ea580c] rounded-full mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#072533] leading-[1.2]">
            What we stand for shows up in how we work
          </h2>

          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed font-normal">
            As a leading legal services and technology company, we believe that trust grows when people communicate clearly, act with integrity, respond with care, and create room for others to do their best work.
          </p>
        </div>

        {/* 5 Cards Layout matching mockup: 2 top, 3 bottom */}
        <div className="space-y-6">
          
          {/* Row 1: 2 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topRow.map((card, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 sm:p-9 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl border-2 border-[#ea580c] flex items-center justify-center mb-5 bg-[#fff7ed]">
                    {card.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#072533] tracking-tight mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bottomRow.map((card, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 sm:p-9 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl border-2 border-[#ea580c] flex items-center justify-center mb-5 bg-[#fff7ed]">
                    {card.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#072533] tracking-tight mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {card.description}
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
