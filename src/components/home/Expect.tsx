export default function Expect() {
  const logos = [
    {
      name: "Stellantis",
      svg: (
        <svg viewBox="0 0 160 40" className="h-7 w-auto fill-current text-slate-700">
          <circle cx="28" cy="20" r="1.8" />
          <circle cx="23" cy="15" r="1.4" />
          <circle cx="33" cy="15" r="1.4" />
          <circle cx="23" cy="25" r="1.4" />
          <circle cx="33" cy="25" r="1.4" />
          <circle cx="19" cy="18" r="1.1" />
          <circle cx="37" cy="18" r="1.1" />
          <circle cx="21" cy="22" r="1.1" />
          <circle cx="35" cy="22" r="1.1" />
          <text
            x="48"
            y="25"
            fontFamily="Arial, sans-serif"
            fontWeight="bold"
            fontSize="15"
            letterSpacing="3"
          >
            STELLANTIS
          </text>
        </svg>
      ),
    },
    {
      name: "Kelly",
      svg: (
        <svg viewBox="0 0 120 40" className="h-8 w-auto fill-current text-slate-600">
          <text
            x="10"
            y="27"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontWeight="bold"
            fontSize="24"
            letterSpacing="1"
          >
            Kelly.
          </text>
        </svg>
      ),
    },
    {
      name: "Neiman Marcus",
      svg: (
        <svg viewBox="0 0 160 40" className="h-7 w-auto fill-current text-slate-700">
          <text
            x="8"
            y="25"
            fontFamily="'Brush Script MT', cursive, Georgia, serif"
            fontSize="21"
            fontStyle="italic"
            letterSpacing="0.5"
          >
            Neiman Marcus
          </text>
        </svg>
      ),
    },
    {
      name: "GM",
      svg: (
        <svg viewBox="0 0 50 40" className="h-9 w-auto text-slate-800">
          <rect x="5" y="2" width="36" height="36" rx="9" fill="#1e293b" />
          <text
            x="11"
            y="25"
            fill="white"
            fontFamily="Arial, sans-serif"
            fontWeight="bold"
            fontSize="18"
            letterSpacing="-0.5"
          >
            gm
          </text>
          <line x1="12" y1="29" x2="33" y2="29" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "Apple",
      svg: (
        <svg viewBox="0 0 40 40" className="h-8 w-auto fill-current text-slate-800">
          <path d="M26.4 20.4c0-4.1 3.3-6.1 3.5-6.2-1.9-2.8-4.9-3.2-5.9-3.2-2.5-.3-4.9 1.5-6.2 1.5-1.3 0-3.3-1.5-5.3-1.4-2.7.1-5.3 1.6-6.7 4.1-2.9 5-1.1 12.3 1.7 16.4 1.4 2 3 4.3 5.2 4.2 2.1-.1 2.9-1.3 5.4-1.3s3.3 1.3 5.5 1.3c2.2 0 3.7-2 5.1-4 1.6-2.3 2.2-4.6 2.3-4.7-.1-.1-4.6-1.7-4.6-6.7zM22.9 8.6c1.1-1.4 1.9-3.3 1.7-5.2-1.6.1-3.6 1.1-4.8 2.5-1 1.2-1.9 3.1-1.7 5 1.8.1 3.7-1 4.8-2.3z" />
        </svg>
      ),
    },
    {
      name: "Boeing",
      svg: (
        <svg viewBox="0 0 140 40" className="h-6 w-auto fill-current text-slate-700">
          <circle cx="16" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M7 20h18M16 11c3 4 5 14 0 18" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <text
            x="36"
            y="26"
            fontFamily="Arial, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="17"
            letterSpacing="2"
          >
            BOEING
          </text>
        </svg>
      ),
    },
  ];

  const metrics = [
    {
      value: ">70%",
      label: "Cost Savings",
      detail:
        "Measurable reduction compared to traditional outside counsel rates and manual internal processing.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-[#b4dff7]/20 flex items-center justify-center text-[#032635]">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z" opacity="0.25" />
            <path d="M11 6h2v6.59l2.29-2.3 1.42 1.42L12 16.41l-4.71-4.7 1.42-1.42L11 12.59V6z" />
            <path d="M6 18h12v2H6z" />
          </svg>
        </div>
      ),
    },
    {
      value: "60%+",
      label: "Faster Turnaround",
      detail:
        "Accelerate cycle times on high-volume contracts, routine compliance, and litigation discovery.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-[#b4dff7]/20 flex items-center justify-center text-[#032635]">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2v11h3v9l7-12h-4l3-8H7z" />
            <path d="M2 6h3v2H2zm-1 5h4v2H1zm2 5h3v2H3z" />
          </svg>
        </div>
      ),
    },
    {
      value: "100%",
      label: "Attorney Oversight",
      detail:
        "Dual-tier quality checks ensure institutional defensibility, legal accuracy, and SLA adherence.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-[#b4dff7]/20 flex items-center justify-center text-[#032635]">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a7 7 0 100 14 7 7 0 000-14zm0 12a5 5 0 110-10 5 5 0 010 10z" />
            <path d="M11.5 5h1v4.5l3 1.8-.5.8-3.5-2.1V5z" />
            <path d="M4 22v-1.5c0-2 3.5-3 8-3s8 1 8 3V22H4z" opacity="0.3" />
            <path d="M12 17.5c-4 0-7 1.2-7 2.5v1h14v-1c0-1.3-3-2.5-7-2.5z" />
          </svg>
        </div>
      ),
    },
    {
      value: ">90%",
      label: "Greater Consistency",
      detail:
        "Standardized legal outputs enforced across corporate playbooks, clause libraries, and risk rubrics.",
      icon: (
        <div className="w-12 h-12 rounded-xl bg-[#b4dff7]/20 flex items-center justify-center text-[#032635]">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 4V1L8 5l4 4V6a6 6 0 11-6 6H4a8 8 0 108-8z" />
            <path d="M10.5 12.5l-1.5-1.5-1.4 1.4 2.9 2.9 5.5-5.5-1.4-1.4z" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-[#f4efe2]">
      {/* 1. Logos Banner: Seamless Horizontal Moving Marquee */}
      <div className="bg-[#ebe4d2] border-y border-[#dfd6c1] py-12 sm:py-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-[#032635] tracking-tight">
            A trusted legal partner to global companies for 20+ years
          </h2>
        </div>

        <style>{`
          @keyframes logosMarquee {
            0% {
              transform: translate3d(0, 0, 0);
            }
            100% {
              transform: translate3d(-50%, 0, 0);
            }
          }
          .logos-track {
            display: flex;
            width: max-content;
            will-change: transform;
            animation: logosMarquee 26s linear infinite;
          }
          .logos-track:hover {
            animation-play-state: paused;
          }
        `}</style>

        {/* Seamless Continuous Moving Logos Track */}
        <div className="logos-track">
          <div className="flex items-center gap-12 sm:gap-20 px-8">
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-200 shrink-0"
                title={logo.name}
              >
                {logo.svg}
              </div>
            ))}
          </div>

          {/* Duplicate set for seamless looping */}
          <div className="flex items-center gap-12 sm:gap-20 px-8">
            {logos.map((logo) => (
              <div
                key={logo.name + "-dup"}
                className="flex items-center justify-center grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-200 shrink-0"
                title={logo.name}
              >
                {logo.svg}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. What to Expect Section */}
      <div className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Eyebrow & Headline */}
          <div className="max-w-4xl mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#032635]/60 block">
              What to expect
            </span>
            {/* Cyan underline bar */}
            <div className="w-12 h-1 bg-[#b4dff7] rounded-full mt-2 mb-4" />

            <h3 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#032635] leading-[1.2]">
              Measurable improvements in legal cost, speed, capacity, and consistency
            </h3>
          </div>

          {/* 4 Performance Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((item) => (
              <div
                key={item.value}
                className="bg-white rounded-2xl p-7 border border-[#e4dcc9] shadow-xs hover:border-[#b4dff7] hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {item.icon}

                  <div className="text-4xl sm:text-[42px] font-black text-[#032635] tracking-tight mt-5">
                    {item.value}
                  </div>

                  <div className="text-lg font-bold text-[#032635] mt-1.5">
                    {item.label}
                  </div>

                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed font-normal">
                    {item.detail}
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
