import Link from "next/link";

export default function NewsAndBlogs() {
  const articles = [
    {
      category: "NEWS",
      title:
        "M&K Seed Global Wins Contract Management Solution Provider of the Year at 2026 LegalTech Breakthrough Awards",
      date: "November 17, 2026",
      href: "#award-2026",
      thumbnail: (
        <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#072533] to-[#051d28] rounded-2xl p-5 flex flex-col justify-between overflow-hidden shadow-inner border border-white/10">
          {/* Subtle floating ambient cyan accents */}
          <div className="pointer-events-none absolute -top-4 -right-4 w-16 h-5 rounded-full bg-[#8ee0f5] -rotate-45 opacity-40" />
          <div className="pointer-events-none absolute bottom-8 right-6 w-12 h-3.5 rounded-full bg-[#8ee0f5] -rotate-30 opacity-50" />
          <div className="pointer-events-none absolute top-12 left-4 w-8 h-2.5 rounded-full bg-[#8ee0f5] -rotate-45 opacity-40" />

          {/* Logo at top */}
          <div className="flex items-center justify-center gap-1.5 opacity-90">
            <svg className="w-4 h-4 text-[#8ee0f5]" viewBox="0 0 32 32" fill="currentColor">
              <circle cx="16" cy="16" r="4" />
              <path d="M16 2v5m0 18v5M2 16h5m18 0h5M6 6l3.5 3.5m13 13L26 26M6 26l3.5-3.5m13-13L26 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="text-[10px] font-black text-white tracking-widest uppercase">
              M&amp;K SEED GLOBAL
            </span>
          </div>

          {/* Central Hexagon Award Crest */}
          <div className="flex flex-col items-center justify-center text-center my-auto">
            <div className="relative px-5 py-3 border border-cyan-400/40 rounded-xl bg-cyan-950/40 backdrop-blur-xs">
              <div className="text-[9px] font-black tracking-widest text-cyan-300 uppercase leading-tight">
                LEGALTECH
              </div>
              <div className="text-[8px] font-bold text-white tracking-wider uppercase leading-tight mt-0.5">
                BREAKTHROUGH
              </div>
              <div className="text-[10px] font-extrabold text-[#8ee0f5] leading-tight mt-0.5">
                AWARDS 2026
              </div>
            </div>
            <span className="text-[8.5px] font-semibold text-cyan-200 mt-2 tracking-tight">
              Contract Management Solution Provider of the Year
            </span>
          </div>

          {/* Pill on bottom left */}
          <div className="flex items-center">
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-[#e0f8ff] text-[#054359] tracking-wider uppercase shadow-xs">
              NEWS
            </span>
          </div>
        </div>
      ),
    },
    {
      category: "NEWS",
      title:
        "M&K Seed Global named a 2026 Inc. Power Partner in Legal Services",
      date: "October 21, 2026",
      href: "#inc-power-partner",
      thumbnail: (
        <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#0a3347] via-[#072533] to-[#041720] rounded-2xl p-5 flex flex-col justify-between overflow-hidden shadow-inner border border-white/10">
          {/* Faint 'B' / Power Partner Watermark */}
          <div className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 text-white/5 font-black text-8xl select-none">
            8
          </div>

          {/* Logo at top */}
          <div className="flex items-center justify-center gap-1.5 opacity-90">
            <svg className="w-4 h-4 text-[#8ee0f5]" viewBox="0 0 32 32" fill="currentColor">
              <circle cx="16" cy="16" r="4" />
              <path d="M16 2v5m0 18v5M2 16h5m18 0h5M6 6l3.5 3.5m13 13L26 26M6 26l3.5-3.5m13-13L26 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="text-[10px] font-black text-white tracking-widest uppercase">
              M&amp;K SEED GLOBAL
            </span>
          </div>

          {/* Headline & Inc. Logo */}
          <div className="text-center my-auto">
            <div className="text-xs sm:text-sm font-black tracking-widest text-cyan-200 uppercase mb-1">
              WE MADE THE LIST!
            </div>
            <div className="font-serif italic font-black text-2xl text-white tracking-tight">
              Inc.
            </div>
            <div className="text-[9px] font-extrabold text-[#8ee0f5] uppercase tracking-widest mt-1">
              POWER PARTNER HONOREE 2026
            </div>
          </div>

          {/* Pill on bottom left */}
          <div className="flex items-center">
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-[#e0f8ff] text-[#054359] tracking-wider uppercase shadow-xs">
              NEWS
            </span>
          </div>
        </div>
      ),
    },
    {
      category: "BLOGS",
      title:
        "Lemon law claims for automotive manufacturers, from warranty complaint to litigation",
      date: "November 8, 2026",
      href: "#lemon-law-claims",
      thumbnail: (
        <div className="relative w-full aspect-[16/10] bg-gradient-to-r from-[#072533] via-[#093345] to-[#0c4056] rounded-2xl p-5 flex flex-col justify-between overflow-hidden shadow-inner border border-white/10">
          
          {/* Automotive Front Grille Graphic on Right */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-end overflow-hidden">
            <svg viewBox="0 0 160 140" className="w-full h-full text-slate-900 drop-shadow-2xl">
              {/* Car hood / bumper / headlight silhouette */}
              <path d="M40 20h80l20 30-10 60h-90l-10-60z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              {/* Car windshield / grille */}
              <rect x="50" y="55" width="60" height="20" rx="3" fill="#1e293b" />
              <rect x="55" y="80" width="50" height="15" rx="2" fill="#334155" />
              {/* Headlights */}
              <polygon points="42,45 52,48 50,56 40,50" fill="#8ee0f5" />
              <polygon points="118,45 108,48 110,56 120,50" fill="#8ee0f5" />
            </svg>
          </div>

          {/* Feature Pills on Left */}
          <div className="space-y-2 relative z-10">
            <div className="inline-block bg-[#051d28] text-white text-[11px] font-bold px-3 py-1 rounded-lg shadow-sm border border-white/10">
              Cost Control
            </div>
            <br />
            <div className="inline-block bg-[#051d28] text-white text-[11px] font-bold px-3 py-1 rounded-lg shadow-sm border border-white/10">
              Claims Management
            </div>
          </div>

          {/* Pill on bottom left */}
          <div className="flex items-center relative z-10 mt-auto">
            <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-[#e0f8ff] text-[#054359] tracking-wider uppercase shadow-xs">
              BLOGS
            </span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="insights" className="bg-[#f7f4ed] py-20 sm:py-24 border-t border-[#e8e4d8] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Eyebrow & Headline */}
        <div className="max-w-5xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#072533]/60 block">
            News and blogs
          </span>
          {/* Cyan underline bar */}
          <div className="w-12 h-1 bg-[#8ee0f5] rounded-full mt-2 mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#072533] leading-[1.2]">
            Insights on contract management, legal operations, technology, AI,
            and the issues shaping legal work
          </h2>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {articles.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between bg-white rounded-3xl p-4 sm:p-5 border border-[#e8e4d8] shadow-xs hover:border-[#8ee0f5] hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div>
                {/* Visual Thumbnail */}
                {item.thumbnail}

                {/* Article Title */}
                <h3 className="mt-5 text-lg sm:text-[19px] font-bold text-[#072533] leading-snug group-hover:text-[#0b4863] transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Publication Date */}
              <div className="mt-4 text-xs sm:text-[13px] font-medium text-slate-500">
                {item.date}
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
