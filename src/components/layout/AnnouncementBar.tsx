import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#051d28] text-white text-xs border-b border-white/10 relative z-30 overflow-hidden py-2.5">
      <style>{`
        @keyframes tickerScroll {
          0% {
            transform: translate3d(100vw, 0, 0);
          }
          100% {
            transform: translate3d(-100%, 0, 0);
          }
        }
        .ticker-item {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          will-change: transform;
          animation: tickerScroll 25s linear infinite;
        }
        .ticker-item:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Single text instance - moving horizontally without repeating */}
      <div className="ticker-item">
        {/* Sponsor announcement & link */}
        <div className="flex items-center gap-3">
          <span className="text-sky-100 font-normal tracking-wide text-xs">
            M&K Seed Global proudly sponsors ACG New York Middle Market Week 2026
          </span>
          <Link
            href="#announcement"
            className="inline-flex items-center px-3.5 py-0.5 rounded-full bg-[#8ee0f5] text-[#051d28] font-bold text-[11px] hover:bg-[#a5eaf9] transition shadow-sm"
          >
            Read more
          </Link>
        </div>

        <span className="text-[#8ee0f5] font-bold mx-8">•</span>

        {/* Milestone highlight */}
        <div className="flex items-center gap-2">
          <span className="text-cyan-200 font-semibold tracking-wide text-xs">
            Celebrating 21 Years of Legal Excellence, Innovation, &amp; Trust.
          </span>
        </div>
      </div>
    </div>
  );
}
