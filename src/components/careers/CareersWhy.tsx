import React from "react";

export default function CareersWhy() {
  const cards = [
    {
      title: "Grow with us",
      description:
        "As Mk Seed Solutions grows, new opportunities grow with it. Take on greater responsibilities, build new skills, and explore different career paths across teams and functions.",
      icon: (
        <svg
          className="w-8 h-8 text-[#032635]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Ascending steps with upward arrow */}
          <path d="M12 20V10" />
          <path d="M18 20V4" />
          <path d="M6 20v-4" />
          <path d="m18 4 3 3" />
          <path d="m18 4-3 3" />
        </svg>
      ),
    },
    {
      title: "Gain global exposure",
      description:
        "Work with colleagues, clients, and partners across industries, markets, and time zones while building experience on projects with an international perspective.",
      icon: (
        <svg
          className="w-8 h-8 text-[#032635]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Globe with network nodes */}
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
    {
      title: "Work at the forefront of legal technology and AI",
      description:
        "Innovation is part of our everyday work. From legal AI to contract lifecycle management and legal operations, you'll contribute to solutions that are shaping the future of legal services.",
      icon: (
        <svg
          className="w-8 h-8 text-[#032635]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Gavel / Tech gear icon */}
          <path d="m14 13-7.5 7.5a2.12 2.12 0 1 1-3-3L11 10" />
          <path d="m16 16 6-6" />
          <path d="m8 8 6-6" />
          <path d="m9 7 8 8" />
          <path d="m21 11-8-8" />
        </svg>
      ),
    },
    {
      title: "Relationships that last",
      description:
        "Strong relationships are built on trust, integrity, and respect. Those principles define how we work with our clients and with one another.",
      icon: (
        <svg
          className="w-8 h-8 text-[#032635]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Collaborative circle of team nodes */}
          <circle cx="9" cy="7" r="3" />
          <circle cx="15" cy="7" r="3" />
          <circle cx="12" cy="17" r="3" />
          <path d="M9 10a5 5 0 0 0-4 4.5" />
          <path d="M15 10a5 5 0 0 1 4 4.5" />
          <path d="M9.5 17a4 4 0 0 0-5-2" />
          <path d="M14.5 17a4 4 0 0 1 5-2" />
        </svg>
      ),
    },
  ];

  return (
    <section id="why-mkseed" className="bg-[#ffffff] py-16 sm:py-24 border-b border-slate-200/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Headline */}
        <div className="max-w-4xl mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#08435c]">
              Why Mk Seed Solutions
            </span>
          </div>
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#032635] leading-[1.2]">
            Build your career with a company that&apos;s growing, innovating, and investing in its people
          </h2>

          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed font-normal">
            At Mk Seed Solutions, you&apos;ll work alongside experienced professionals, gain exposure to evolving legal technologies, and build your career with a company that has been helping organizations solve complex legal challenges for more than 20 years.
          </p>
        </div>

        {/* 4 Cards Grid - Styled with Light Sky Blue (#b4dff7) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="group relative bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] rounded-[22px] p-7 sm:p-9 shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between min-h-[220px] border border-[#9cd2f2]"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#032635] leading-snug">
                  {card.title}
                </h3>
                <div className="w-12 h-12 rounded-xl bg-[#032635]/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
                  {card.icon}
                </div>
              </div>

              <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-[#032635]/90">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
