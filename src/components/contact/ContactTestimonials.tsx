export default function ContactTestimonials() {
  const testimonials = [
    {
      id: 1,
      quote:
        "The team at Mk seed brought a level of expertise and efficiency that transformed our operations. Their scalable model fit perfectly with our growing needs.",
      author: "VP Operations, Leading SaaS Company, San Francisco",
    },
    {
      id: 2,
      quote:
        "Working with Mk seed allowed us to reduce our outside counsel spend significantly while maintaining the highest quality standards across all deliverables.",
      author: "Chief Officer, Global Financial Services Firm, Chicago",
    },
    {
      id: 3,
      quote:
        "Mk seed's ability to ramp up quickly and deliver consistent results made them our go-to partner for large-scale document review and compliance projects.",
      author: "Senior Director, Top E-commerce Platform, Seattle",
    },
    {
      id: 4,
      quote:
        "During the course of the project I found the Mk seed team to be professional and very pleasant to work with. Client experience is very important to them and you will see this right from onboarding to their reporting style and feedback calls.",
      author: "Lead Counsel, Fastest Growing Tech Company, Boston",
    },
    {
      id: 5,
      quote:
        "Mk seed has been an invaluable partner in managing our contract review process. Their attention to detail and turnaround time exceeded our expectations consistently.",
      author: "General Counsel, Fortune 500 Healthcare Company, New York",
    },
  ];

  return (
    <section className="bg-[#f4efe2] py-16 sm:py-20 lg:py-24 border-t border-[#e4dcc9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        
        {/* Section Eyebrow & Headline */}
        <div className="max-w-5xl">
          <span className="text-sm sm:text-[15px] font-bold text-[#032635]/70 tracking-wide block">
            Client testimonials
          </span>
          {/* Light Sky Blue underline bar */}
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mt-2 mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#032635] leading-[1.2]">
            See how teams use Mk seed to improve speed, consistency, and delivery quality
          </h2>
        </div>

      </div>

      {/* Infinite Horizontal Carousel Slider Container */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left and right soft edge fade gradients */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#f4efe2] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#f4efe2] to-transparent z-10" />

        {/* Marquee Animation Styles */}
        <style>{`
          @keyframes testimonialsSlide {
            0% {
              transform: translate3d(0, 0, 0);
            }
            100% {
              transform: translate3d(-50%, 0, 0);
            }
          }
          .testimonials-slider-track {
            display: flex;
            width: max-content;
            will-change: transform;
            animation: testimonialsSlide 38s linear infinite;
          }
          .testimonials-slider-track:hover {
            animation-play-state: paused;
          }
        `}</style>

        {/* Track containing 2 sets for seamless loop */}
        <div className="testimonials-slider-track">
          
          {/* First set of 5 cards */}
          <div className="flex items-stretch gap-6 px-3">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="w-[300px] sm:w-[350px] md:w-[380px] shrink-0 bg-gradient-to-b from-[#d4ecfa] via-[#b4dff7] to-[#8ccbf0] rounded-3xl p-6 sm:p-7 border border-sky-300/60 border-b-[8px] border-b-[#032635] shadow-lg flex flex-col justify-between hover:-translate-y-1 transition-all duration-200 select-none"
              >
                <div>
                  {/* Quotation Mark */}
                  <div className="text-[#032635] text-3xl font-serif font-black leading-none mb-2 select-none">
                    “
                  </div>

                  {/* 5 Stars Rating */}
                  <div className="flex items-center gap-0.5 text-[#032635] text-sm mb-4">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>

                  {/* Quote Text */}
                  <p className="text-[#032635] text-[13px] sm:text-[13.5px] font-medium leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                {/* Author / Role */}
                <div className="mt-6 pt-4 border-t border-[#032635]/15 text-[11px] sm:text-xs text-[#032635]/85 font-semibold leading-snug">
                  {item.author}
                </div>
              </div>
            ))}
          </div>

          {/* Duplicate set of 5 cards for seamless infinite animation */}
          <div className="flex items-stretch gap-6 px-3" aria-hidden="true">
            {testimonials.map((item) => (
              <div
                key={`dup-${item.id}`}
                className="w-[300px] sm:w-[350px] md:w-[380px] shrink-0 bg-gradient-to-b from-[#d4ecfa] via-[#b4dff7] to-[#8ccbf0] rounded-3xl p-6 sm:p-7 border border-sky-300/60 border-b-[8px] border-b-[#032635] shadow-lg flex flex-col justify-between hover:-translate-y-1 transition-all duration-200 select-none"
              >
                <div>
                  {/* Quotation Mark */}
                  <div className="text-[#032635] text-3xl font-serif font-black leading-none mb-2 select-none">
                    “
                  </div>

                  {/* 5 Stars Rating */}
                  <div className="flex items-center gap-0.5 text-[#032635] text-sm mb-4">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>

                  {/* Quote Text */}
                  <p className="text-[#032635] text-[13px] sm:text-[13.5px] font-medium leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                {/* Author / Role */}
                <div className="mt-6 pt-4 border-t border-[#032635]/15 text-[11px] sm:text-xs text-[#032635]/85 font-semibold leading-snug">
                  {item.author}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
