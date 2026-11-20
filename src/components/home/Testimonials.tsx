export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "LegalEase Solutions has been an invaluable partner in managing our contract review process. Their attention to detail and turnaround time exceeded our expectations consistently.",
      author: "General Counsel, Fortune 500 Healthcare Company, New York",
    },
    {
      quote:
        "The team at LegalEase Solutions brought a level of expertise and efficiency that transformed our legal operations. Their scalable model fit perfectly with our growing needs.",
      author: "VP Legal Operations, Leading SaaS Company, San Francisco",
    },
    {
      quote:
        "Working with LegalEase Solutions allowed us to reduce our outside counsel spend significantly while maintaining the highest quality standards across all deliverables.",
      author: "Chief Legal Officer, Global Financial Services Firm, Chicago",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#073c61] via-[#063556] to-[#052b47] text-white py-20 sm:py-28 relative overflow-hidden">
      
      {/* Ambient background glows */}
      <div
        className="pointer-events-none absolute top-1/4 -left-20 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-1/4 -right-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Eyebrow & Headline */}
        <div className="max-w-4xl mb-14">
          <span className="text-sm sm:text-[15px] font-bold text-[#d1e4f3] tracking-wide block">
            Client testimonials
          </span>
          {/* Orange underline bar */}
          <div className="w-12 h-1 bg-[#f7941d] rounded-full mt-2 mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-white leading-[1.2]">
            See how legal teams use LegalEase to improve speed, consistency, and delivery quality
          </h2>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#052841]/90 backdrop-blur-sm rounded-3xl p-8 sm:p-9 border border-white/10 shadow-2xl flex flex-col justify-between hover:border-white/20 transition-all duration-200 group"
            >
              <div>
                {/* 5 Stars Rating in Orange */}
                <div className="flex items-center gap-1 text-[#f7941d] text-lg mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-slate-200 text-sm sm:text-[15.5px] leading-[1.72] font-normal">
                  {item.quote}
                </p>
              </div>

              {/* Author & Quote Mark Bottom */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-end justify-between gap-4">
                <span className="text-xs sm:text-[13px] font-semibold text-slate-300 leading-snug">
                  {item.author}
                </span>

                {/* Styled Quote Mark Icon */}
                <div className="text-[#0d4a72] group-hover:text-[#f7941d]/40 transition-colors shrink-0">
                  <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
