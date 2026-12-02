import Link from "next/link";

export default function AnnouncementBar() {
  const tickerContent = (
    <div className="inline-flex items-center shrink-0">
      {/* Sponsor announcement & link */}
      <div className="inline-flex items-center gap-3">
        <span className="text-sky-100 font-normal tracking-wide text-xs">
          M&amp;K Seed Global proudly sponsors ACG New York Middle Market Week 2026
        </span>
        <Link
          href="/contact"
          className="inline-flex items-center px-3.5 py-0.5 rounded-full bg-[#b4dff7] text-[#021b26] font-bold text-[11px] hover:bg-[#cbe9fa] transition shadow-sm"
        >
          Read more
        </Link>
      </div>

      {/* Balanced Separator */}
      <span className="text-[#b4dff7] font-bold mx-8 sm:mx-12 select-none">•</span>

      {/* Milestone highlight without "21 Years of" */}
      <div className="inline-flex items-center gap-2">
        <span className="text-[#b4dff7] font-semibold tracking-wide text-xs">
          Celebrating Legal Excellence, Innovation, &amp; Trust.
        </span>
      </div>

      {/* Balanced Trailing Separator */}
      <span className="text-[#b4dff7] font-bold mx-8 sm:mx-12 select-none">•</span>
    </div>
  );

  return (
    <div className="bg-[#021b26] text-white text-xs border-b border-white/10 relative z-30 overflow-hidden py-2.5">
      <style>{`
        @keyframes tickerScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: tickerScroll 28s linear infinite;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Continuous smooth ticker track with seamless spacing */}
      <div className="ticker-track">
        {tickerContent}
        {tickerContent}
      </div>
    </div>
  );
}
