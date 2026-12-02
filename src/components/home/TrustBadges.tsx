export default function TrustBadges() {
  return (
    <div className="flex items-center flex-wrap gap-2.5 sm:gap-3.5 mb-8">
      {/* 1. Clutch Octagon Badge */}
      <div className="bg-white/95 backdrop-blur-sm rounded-lg px-2.5 py-1.5 shadow-sm border border-white/20 flex flex-col items-center justify-center min-w-[62px] h-[52px] transition hover:scale-105">
        <div className="border border-gray-400 rounded-sm px-1.5 py-0.5 w-full flex items-center justify-center">
          <span className="text-[11px] font-black tracking-tight text-[#032635]">
            Clutch
          </span>
        </div>
        <div className="flex text-[#ff5722] text-[8px] mt-0.5">
          ★★★★★
        </div>
      </div>

      {/* 2. GoodFirms Card */}
      <div className="bg-white rounded-lg px-3 py-1.5 shadow-sm border border-white/20 flex flex-col items-center justify-center min-w-[76px] h-[52px] transition hover:scale-105">
        <span className="text-[8px] font-extrabold tracking-wider text-[#1e293b] uppercase">
          EXCELLENT
        </span>
        <div className="flex text-[#eab308] text-[9px] leading-tight my-0.5">
          ★★★★★
        </div>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#032635]" />
          <span className="text-[9px] font-bold text-[#334155]">GoodFirms</span>
        </div>
      </div>

      {/* 3. Best Performer 2026 Shield */}
      <div className="bg-white rounded-lg px-2.5 py-1.5 shadow-sm border border-blue-200 flex flex-col items-center justify-center min-w-[68px] h-[52px] text-center transition hover:scale-105">
        <span className="text-[8px] font-bold text-blue-600 uppercase tracking-tighter">
          SourceForge
        </span>
        <span className="text-[8px] font-extrabold text-[#032635] leading-tight">
          Best Performer
        </span>
        <span className="text-[8px] font-medium text-gray-500">2026</span>
      </div>

      {/* 4. Inc. Power Partner 2026 */}
      <div className="bg-white rounded-lg px-2.5 py-1.5 shadow-sm border border-gray-200 flex flex-col items-start justify-center min-w-[90px] h-[52px] transition hover:scale-105">
        <span className="text-[9px] font-black text-[#111827] leading-none">
          Inc. Power Partner
        </span>
        <span className="text-[8px] font-bold text-[#08435c] mt-0.5">
          2026
        </span>
        <span className="text-[7.5px] font-semibold text-gray-500 leading-none">
          Legal Services
        </span>
      </div>

      {/* 5. Supporting Sponsor MMW 2026 */}
      <div className="bg-[#f4efe2] rounded-lg px-2.5 py-1.5 shadow-sm border border-[#b4dff7] flex flex-col items-center justify-center min-w-[70px] h-[52px] text-center transition hover:scale-105">
        <span className="text-[7.5px] font-semibold text-[#032635] uppercase leading-none">
          supporting sponsor
        </span>
        <span className="text-[12px] font-black tracking-tight text-[#032635] leading-tight">
          MMW
        </span>
        <span className="text-[7.5px] font-bold text-[#08435c] leading-none">
          2026
        </span>
      </div>

      {/* 6. LegalTech Breakthrough Awards */}
      <div className="bg-[#032635] text-white rounded-lg px-2.5 py-1 shadow-sm border border-[#b4dff7]/40 flex flex-col items-center justify-center min-w-[76px] h-[52px] text-center transition hover:scale-105">
        <span className="text-[6.5px] font-black tracking-widest text-[#b4dff7] uppercase leading-none">
          LEGALTECH
        </span>
        <span className="text-[6px] font-bold text-gray-200 uppercase leading-none mt-0.5">
          BREAKTHROUGH
        </span>
        <span className="text-[7px] font-extrabold text-[#b4dff7] leading-none mt-0.5">
          AWARDS 2024
        </span>
        <span className="text-[5.5px] text-gray-300 leading-none mt-0.5">
          Provider of the Year
        </span>
      </div>
    </div>
  );
}
