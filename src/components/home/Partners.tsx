export default function Partners() {
  const partnersRow1 = [
    {
      name: "Filevine",
      svg: (
        <div className="flex items-center gap-2">
          {/* Filevine Chevron roof icon */}
          <svg className="w-5 h-5 text-[#073c61]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 4l-8 7.5 1.5 1.5L12 7l6.5 6 1.5-1.5L12 4z" />
            <path d="M12 9l-5 4.5 1.5 1.5L12 12l3.5 3 1.5-1.5L12 9z" />
          </svg>
          <span className="font-extrabold text-[17px] tracking-tight text-[#112437]">
            Filevine
          </span>
        </div>
      ),
    },
    {
      name: "eBrevia",
      svg: (
        <div className="flex flex-col items-center leading-none">
          <div className="border-2 border-[#112437] px-2 py-0.5 rounded-sm">
            <span className="font-black text-[13px] tracking-wider text-[#112437] uppercase">
              eBREVIA
            </span>
          </div>
          <span className="text-[7.5px] font-bold text-slate-500 tracking-tight mt-0.5">
            A DFIN Company
          </span>
        </div>
      ),
    },
    {
      name: "Avokaado",
      svg: (
        <div className="flex items-center gap-2">
          {/* Avokaado leaf / avocado outline icon */}
          <div className="w-5 h-5 rounded-full border-2 border-[#22c55e] flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
          </div>
          <span className="font-bold text-[16px] tracking-tight text-[#1e293b]">
            Avokaado<span className="text-[10px] text-slate-400">®</span>
          </span>
        </div>
      ),
    },
    {
      name: "Luminance",
      svg: (
        <div className="flex items-center gap-2">
          {/* Luminance origami / sailboat geometric icon */}
          <svg className="w-5 h-5 text-[#0284c7]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 18l14-14v14H4z" opacity="0.4" />
            <path d="M18 4l2 14h-8l6-14z" />
          </svg>
          <span className="font-semibold text-[16px] tracking-tight text-[#334155]">
            Luminance
          </span>
        </div>
      ),
    },
    {
      name: "DocuSign",
      svg: (
        <div className="flex items-center gap-2">
          {/* DocuSign modern black/purple square symbol */}
          <div className="w-4 h-4 rounded-sm bg-[#111827] flex items-center justify-center">
            <div className="w-2 h-2 rounded-xs bg-[#ef4444]" />
          </div>
          <span className="font-black text-[17px] tracking-tight text-[#111827]">
            docusign
          </span>
        </div>
      ),
    },
    {
      name: "Catylex",
      svg: (
        <div className="flex items-center gap-1.5">
          {/* Catylex magnifying glass Q icon */}
          <div className="w-5 h-5 rounded-full border-2 border-[#0284c7] flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-[#0284c7] rounded-full translate-x-0.5 translate-y-0.5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-extrabold text-[15px] tracking-tight text-[#0284c7]">
              Catylex
            </span>
            <span className="text-[6.5px] font-bold text-slate-400 tracking-wider uppercase">
              CONTRACT INTELLIGENCE
            </span>
          </div>
        </div>
      ),
    },
  ];

  const partnersRow2 = [
    {
      name: "LinkSquares",
      svg: (
        <div className="flex items-center gap-2">
          {/* LinkSquares cyan linked squares icon */}
          <div className="relative w-5 h-5">
            <div className="absolute top-0 left-0 w-3.5 h-3.5 border-2 border-[#8ee0f5] rounded-xs" />
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-[#8ee0f5] rounded-xs bg-white" />
          </div>
          <span className="font-extrabold text-[17px] tracking-tight text-[#112437]">
            LinkSquares
          </span>
        </div>
      ),
    },
    {
      name: "SimpleLegal",
      svg: (
        <div className="flex items-center gap-2">
          {/* SimpleLegal blue swirl icon */}
          <svg className="w-5 h-5 text-[#38bdf8]" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="12" cy="12" r="4" fill="currentColor" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-[15px] tracking-tight text-[#1e293b]">
              SimpleLegal
            </span>
            <span className="text-[7px] font-semibold text-slate-500">
              An Onit Company
            </span>
          </div>
        </div>
      ),
    },
    {
      name: "LEAH",
      svg: (
        <div className="flex items-center">
          <span className="font-black text-[20px] tracking-widest text-[#0f172a]">
            LEAH<span className="text-[#8ee0f5]">.</span>
          </span>
        </div>
      ),
    },
  ];

  return (
    <section className="bg-[#f7f4ed] py-20 sm:py-24 border-t border-[#e8e4d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Eyebrow & Headline */}
        <div className="max-w-4xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#072533]/60 block">
            Our Partners
          </span>
          {/* Cyan underline bar */}
          <div className="w-12 h-1 bg-[#8ee0f5] rounded-full mt-2 mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#072533] leading-[1.2]">
            Partnerships with leading companies across the legal technology ecosystem
          </h2>
        </div>

        {/* Partners Pill Badges Container */}
        <div className="bg-white border border-[#e8e4d8] rounded-3xl p-8 sm:p-12 shadow-xs space-y-6">
          
          {/* Row 1 (6 partners) */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5">
            {partnersRow1.map((partner) => (
              <div
                key={partner.name}
                className="bg-[#f7f4ed] hover:bg-[#8ee0f5]/20 rounded-full px-6 py-3.5 min-h-[52px] flex items-center justify-center shadow-xs border border-[#e8e4d8] hover:border-[#8ee0f5] hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                {partner.svg}
              </div>
            ))}
          </div>

          {/* Row 2 (3 partners, centered) */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5">
            {partnersRow2.map((partner) => (
              <div
                key={partner.name}
                className="bg-[#f7f4ed] hover:bg-[#8ee0f5]/20 rounded-full px-6 py-3.5 min-h-[52px] flex items-center justify-center shadow-xs border border-[#e8e4d8] hover:border-[#8ee0f5] hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                {partner.svg}
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
