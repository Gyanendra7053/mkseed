import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#052438] text-white text-xs border-b border-white/10 relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        {/* Left: Sponsor announcement & Read more pill */}
        <div className="flex items-center flex-wrap justify-center md:justify-start gap-2.5">
          <span className="text-sky-100 font-normal tracking-wide">
            Proudly sponsors ACG New York Middle Market Week 2026
          </span>
          <Link
            href="#events"
            className="inline-flex items-center px-3 py-0.5 rounded-full bg-white text-[#052438] font-semibold text-[11px] hover:bg-sky-50 transition shadow-sm"
          >
            Read more
          </Link>
        </div>

        {/* Right: Milestone highlight */}
        <div className="flex items-center gap-2">
          <span className="text-[#e5aa38] font-medium tracking-wide">
            Celebrating 21 Years of Legal Excellence, Innovation, &amp; Trust.
          </span>
          <Link
            href="#story"
            className="text-white/80 hover:text-white font-medium underline-offset-2 hover:underline text-[11px]"
          >
            Learn more
          </Link>
        </div>
      </div>
    </div>
  );
}
