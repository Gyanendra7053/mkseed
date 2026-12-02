import Link from "next/link";

export default function CareersCta() {
  return (
    <section className="bg-[#032635] text-white py-16 sm:py-20 relative overflow-hidden">
      {/* Ambient gradient glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#b4dff7]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#b4dff7]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-[#b4dff7] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-3">
          Join Mk Seed Solutions
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
          Ready to build your career at the forefront of legal innovation?
        </h2>

        <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Discover a collaborative culture where your expertise is valued, your career is nurtured, and your work impacts global business.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:careers@mkseed.com?subject=Career%20Opportunity%20Inquiry%20-%20Mk%20Seed"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.98]"
          >
            <span>Email Talent Team</span>
            <span>✉</span>
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 hover:border-white text-white font-bold text-sm sm:text-base hover:bg-white/10 transition-all"
          >
            <span>Contact Us</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
