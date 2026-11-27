import Link from "next/link";

export default function ContactCareersBanner() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rounded Navy Card Container */}
        <div className="relative overflow-hidden bg-[#052d48] rounded-[36px] sm:rounded-[44px] py-16 sm:py-20 px-6 sm:px-12 lg:px-16 text-center shadow-2xl border border-slate-100/10">
          
          {/* Decorative Orange Organic Blobs in bottom-right matching screenshot */}
          <div className="pointer-events-none absolute bottom-0 right-0 select-none overflow-hidden z-0">
            <svg
              className="w-72 h-44 sm:w-96 sm:h-56 text-[#f7941d] translate-x-8 translate-y-6 opacity-95"
              viewBox="0 0 320 200"
              fill="currentColor"
            >
              {/* Primary large smooth blob */}
              <ellipse cx="230" cy="170" rx="140" ry="90" transform="rotate(-15 230 170)" />
              {/* Secondary smooth accent blob */}
              <circle cx="310" cy="110" r="45" />
            </svg>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            
            {/* White Radial Spark / Burst Icon */}
            <div className="mb-5 flex items-center justify-center">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-8 h-8 sm:w-9 sm:h-9 text-white"
              >
                {/* 12 radial rounded capsule rays */}
                <line x1="16" y1="2" x2="16" y2="7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="16" y1="24.5" x2="16" y2="30" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="2" y1="16" x2="7.5" y2="16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="24.5" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="6.1" y1="6.1" x2="10" y2="10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="22" y1="22" x2="25.9" y2="25.9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="6.1" y1="25.9" x2="10" y2="22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="22" y1="10" x2="25.9" y2="6.1" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="9.5" y1="3.5" x2="12" y2="8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="20" y1="24" x2="22.5" y2="28.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="3.5" y1="22.5" x2="8" y2="20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="24" y1="12" x2="28.5" y2="9.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>

            {/* Main Headline */}
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-white tracking-tight leading-snug">
              Looking for a{" "}
              <span className="text-[#f7941d] underline decoration-[#f7941d] decoration-2 underline-offset-4 font-black">
                career with Mk seed
              </span>
              ?
            </h2>

            {/* Subheading */}
            <p className="mt-3.5 text-sm sm:text-base text-slate-200/90 font-medium">
              Check out our open positions and connect with us.
            </p>

            {/* CTA Button */}
            <div className="mt-8">
              <Link
                href="/#careers"
                className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-2xl bg-[#ea580c] hover:bg-[#d94e07] text-white font-bold text-sm sm:text-[15px] shadow-lg shadow-orange-950/20 transition-all hover:scale-[1.02] active:scale-[0.98] group"
              >
                <span>Check out open positions</span>
                {/* White circle with orange arrow */}
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#ea580c] shadow-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M17 7H9M17 7V15"
                    />
                  </svg>
                </div>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
