import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#002741] text-slate-200 pt-16 pb-14 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: Brand, About & Contact Details (col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-8 h-8 flex items-center justify-center">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="w-8 h-8 text-[#f7941d]"
                >
                  <line x1="16" y1="2" x2="16" y2="7" stroke="#f7941d" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="16" y1="25" x2="16" y2="30" stroke="#f7941d" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="2" y1="16" x2="7" y2="16" stroke="#f7941d" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="25" y1="16" x2="30" y2="16" stroke="#f7941d" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="6.1" y1="6.1" x2="9.6" y2="9.6" stroke="#f7941d" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="22.4" y1="22.4" x2="25.9" y2="25.9" stroke="#f7941d" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="6.1" y1="25.9" x2="9.6" y2="22.4" stroke="#f7941d" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="22.4" y1="9.6" x2="25.9" y2="6.1" stroke="#f7941d" strokeWidth="2.2" strokeLinecap="round" />
                  <circle cx="16" cy="16" r="3.2" fill="#f7941d" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <div className="flex items-baseline gap-0.5">
                  <span className="text-2xl font-black tracking-tight text-white">
                    LEGALEASE
                  </span>
                  <span className="text-xs font-semibold text-[#f7941d]">®</span>
                </div>
                <span className="text-[9px] font-bold tracking-[0.22em] text-slate-400 uppercase">
                  SOLUTIONS LLC
                </span>
              </div>
            </Link>

            {/* Description */}
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm font-normal">
              An attorney-led, AI-powered legal solutions provider with 20+ years
              of enterprise-scale delivery experience.
            </p>

            {/* Contact Details with Orange Icons */}
            <div className="space-y-3.5 text-sm pt-1">
              {/* Address */}
              <div className="flex items-start gap-3">
                <svg
                  className="w-4 h-4 text-[#f7941d] mt-1 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-slate-300 leading-snug">
                  127 S. Main Street #10,<br />Plymouth, MI 48170
                </span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 text-[#f7941d] shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href="tel:+18665346177"
                  className="text-slate-300 hover:text-[#f7941d] transition-colors"
                >
                  +1(866)534-6177
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 text-[#f7941d] shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:contact@legaleasesolutions.com"
                  className="text-slate-300 hover:text-[#f7941d] transition-colors"
                >
                  contact@legaleasesolutions.com
                </a>
              </div>
            </div>

            {/* Certifications Badges */}
            <div className="flex items-center gap-2.5 pt-3">
              {/* Badge 1: NMSDC */}
              <div className="bg-white rounded-md px-2.5 py-1.5 h-12 flex flex-col justify-center items-center shadow-sm">
                <div className="flex items-center gap-1">
                  <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-500" />
                  <span className="text-[10px] font-black tracking-tight text-[#112437] uppercase">
                    NATIONAL
                  </span>
                </div>
                <span className="text-[5.5px] font-semibold text-slate-500 leading-tight text-center">
                  Minority Supplier<br />Development Council
                </span>
              </div>

              {/* Badge 2: ISO / Certified */}
              <div className="bg-white rounded-md px-2.5 py-1.5 h-12 flex flex-col justify-center items-center shadow-sm">
                <div className="w-6 h-6 rounded-full border-2 border-[#1e3a8a] flex items-center justify-center">
                  <span className="text-[11px] font-black text-[#1e3a8a] leading-none">
                    R
                  </span>
                </div>
                <span className="text-[5.5px] font-bold text-slate-600 mt-0.5 leading-none">
                  Certified by RQS
                </span>
              </div>

              {/* Badge 3: Global Emblem / Accreditation */}
              <div className="bg-white rounded-md px-2.5 py-1.5 h-12 flex flex-col justify-center items-center shadow-sm min-w-[50px]">
                <div className="flex items-center text-[#f7941d]">
                  <svg className="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <span className="text-[6px] font-black text-[#112437] mt-0.5 uppercase tracking-tighter">
                  ISO 27001
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: SOLUTIONS (col-span-3) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-[#f7941d] uppercase mb-5">
              SOLUTIONS
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#clm" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  CLM Implementation &amp; Optimization
                </Link>
              </li>
              <li>
                <Link href="#migration" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  Contract Data Migration
                </Link>
              </li>
              <li>
                <Link href="#abstraction" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  AI Powered Contract Abstraction
                </Link>
              </li>
              <li>
                <Link href="#review" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  AI Assisted Contract Review
                </Link>
              </li>
              <li>
                <Link href="#nda" className="inline-flex items-center gap-2 text-slate-300 hover:text-[#f7941d] transition-colors">
                  <span>AI-Accelerated NDA Review</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#14b8a6]/25 text-[#2dd4bf] border border-[#2dd4bf]/40 leading-none">
                    New
                  </span>
                </Link>
              </li>
              <li>
                <Link href="#finra" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  FINRA Compliance Services
                </Link>
              </li>
              <li>
                <Link href="#aml" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  AML Compliance
                </Link>
              </li>
              <li>
                <Link href="#privacy" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  Data Privacy &amp; AI Governance
                </Link>
              </li>
              <li>
                <Link href="#virtual-attorney" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  Virtual Attorney
                </Link>
              </li>
              <li>
                <Link href="#litigation" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  Litigation Management &amp; Support
                </Link>
              </li>
              <li>
                <Link href="#research" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  Legal Research
                </Link>
              </li>
              <li>
                <Link href="#ai-service" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  Legal AI-as-a-service
                </Link>
              </li>
              <li>
                <Link href="#small-law" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  AI for Small Law Firms
                </Link>
              </li>
              <li>
                <Link href="#alsp" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                  Alternative legal service provider (ALSP)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: ABOUT US & INDUSTRIES (col-span-2) */}
          <div className="lg:col-span-2 space-y-9">
            {/* ABOUT US */}
            <div>
              <h3 className="text-sm font-bold tracking-wider text-[#f7941d] uppercase mb-4">
                ABOUT US
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="#overview" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link href="#story" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Our story
                  </Link>
                </li>
                <li>
                  <Link href="#ethos" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Ethos
                  </Link>
                </li>
                <li>
                  <Link href="#life" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Life at LegalEase Solutions
                  </Link>
                </li>
              </ul>
            </div>

            {/* INDUSTRIES */}
            <div>
              <h3 className="text-sm font-bold tracking-wider text-[#f7941d] uppercase mb-4">
                INDUSTRIES
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="#automotive" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Automotive
                  </Link>
                </li>
                <li>
                  <Link href="#private-equity" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Private Equity
                  </Link>
                </li>
                <li>
                  <Link href="#investment-banks" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Investment Banks
                  </Link>
                </li>
                <li>
                  <Link href="#tech-it" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Technology &amp; IT
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: PRODUCTS, RESOURCES, OTHER LINKS & SOCIALS (col-span-3) */}
          <div className="lg:col-span-3 space-y-7">
            {/* PRODUCTS */}
            <div>
              <h3 className="text-sm font-bold tracking-wider text-[#f7941d] uppercase mb-3">
                PRODUCTS
              </h3>
              <p className="text-sm text-slate-300 leading-snug">
                <Link href="#pe-nda" className="hover:text-[#f7941d] transition-colors">
                  AI-powered NDA automation platform for Private Equity (PE) firms
                </Link>
              </p>
            </div>

            {/* RESOURCES */}
            <div>
              <h3 className="text-sm font-bold tracking-wider text-[#f7941d] uppercase mb-3">
                RESOURCES
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="#blogs" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link href="#case-studies" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Case studies
                  </Link>
                </li>
                <li>
                  <Link href="#news" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    News
                  </Link>
                </li>
                <li>
                  <Link href="#calculator" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    NDA cost savings calculator
                  </Link>
                </li>
              </ul>
            </div>

            {/* OTHER LINKS */}
            <div>
              <h3 className="text-sm font-bold tracking-wider text-[#f7941d] uppercase mb-3">
                OTHER LINKS
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="#contact" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Contact us
                  </Link>
                </li>
                <li>
                  <Link href="#careers" className="text-slate-300 hover:text-[#f7941d] transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="pt-1">
              <span className="text-xs text-slate-400 font-medium block mb-2.5">
                Find us on
              </span>
              <div className="flex items-center gap-3.5">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-[#0077b5] text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-sm"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-[#ff0000] text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-sm"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                {/* X (formerly Twitter) */}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-sm"
                  aria-label="X (Twitter)"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 LegalEase Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#privacy" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#terms" className="hover:text-slate-200 transition-colors">
              Terms of Service
            </Link>
            <Link href="#security" className="hover:text-slate-200 transition-colors">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
