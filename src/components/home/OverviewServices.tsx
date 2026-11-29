import Link from "next/link";

export default function OverviewServices() {
  const services = [
    {
      title: "Contract Management",
      desc: "End-to-end contract support for greater speed and control",
      href: "#clm",
      icon: (
        <svg className="w-6 h-6 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: "Legal Operations",
      desc: "Operational support to improve efficiency and visibility",
      href: "#legal-ops",
      icon: (
        <svg className="w-6 h-6 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
    },
    {
      title: "Compliance & Risk",
      desc: "Process, review and monitoring support across regulations",
      href: "#compliance",
      icon: (
        <svg className="w-6 h-6 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Business Support",
      desc: "High-quality support for specialised business needs",
      href: "#business-support",
      icon: (
        <svg className="w-6 h-6 text-[#072533]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
  ];

  return (
    <div id="who-we-are" className="bg-[#f7f4ed] text-[#072533] scroll-mt-20">
      <span id="about" className="scroll-mt-20 block" />
      {/* Top Part: About Us & Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-16">
        
        {/* ABOUT US Header Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left: Eyebrow + Heading */}
          <div className="md:col-span-6 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#072533]/60 block mb-2">
              ABOUT US
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#072533] leading-[1.2] tracking-tight">
              A trusted partner for complex, high-volume work.
            </h2>
          </div>

          {/* Divider */}
          <div className="hidden md:block md:col-span-1 self-stretch flex justify-center">
            <div className="w-px h-full min-h-[100px] bg-[#072533]/15 mx-auto" />
          </div>

          {/* Right: Narrative & Link */}
          <div className="md:col-span-5 lg:col-span-6 flex flex-col justify-between">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#072533]/80 font-normal">
              M&amp;K Seed Global is a professional services company that helps businesses manage critical legal and business processes with efficiency, accuracy and scale. We combine skilled talent, structured delivery and a client-focused approach to create lasting value.
            </p>
            <div className="mt-4">
              <Link
                href="#who-we-are"
                className="inline-flex items-center gap-1.5 font-bold text-sm text-[#072533] hover:text-[#0c445c] transition-colors group"
              >
                <span>Learn More About Us</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* OUR SERVICES / PRODUCTS Grid */}
        <div id="products" className="mt-14 sm:mt-16 scroll-mt-24">
          <span id="services" className="scroll-mt-24 block" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#072533]/60 block mb-6">
            OUR SERVICES
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative bg-white rounded-2xl p-6 sm:p-7 border border-[#e8e4d8] hover:border-[#8ee0f5] shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[180px]"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f7f4ed] flex items-center justify-center mb-5 group-hover:bg-[#8ee0f5]/20 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-base sm:text-[17px] text-[#072533] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#072533]/70 mt-1.5 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-6 flex justify-end">
                  <span className="text-base text-[#072533]/50 group-hover:text-[#072533] group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </section>

      {/* Full-width "Let's start a conversation." Banner */}
      <section className="bg-[#072533] text-white py-8 sm:py-9 border-t border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
            
            {/* Left: Heading */}
            <div className="shrink-0">
              <h3 className="text-2xl sm:text-[28px] font-black tracking-tight text-white">
                Let’s start a conversation.
              </h3>
            </div>

            {/* Vertical Divider */}
            <div className="hidden md:block w-px h-8 bg-white/20 shrink-0" />

            {/* Center: Subtext */}
            <div className="flex-1 max-w-xl">
              <p className="text-xs sm:text-sm text-slate-300 leading-normal">
                Tell us about your requirements, and we’ll explore how we can support your goals.
              </p>
            </div>

            {/* Right: CTA Button */}
            <div className="shrink-0 w-full sm:w-auto">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#8ee0f5] hover:bg-[#a6eaf9] text-[#072533] font-bold text-sm transition-all shadow-md active:scale-[0.98]"
              >
                <span>Contact Us</span>
                <span>→</span>
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
