import Link from "next/link";

export default function ServicesDeliveryModel() {
  const steps = [
    {
      num: "01",
      title: "Playbook Codification",
      desc: "We analyze your past matters, templates, and preferred fallback positions to build defensible, repeatable review guidelines.",
    },
    {
      num: "02",
      title: "Hybrid Human + AI Deployment",
      desc: "Domain-specific AI models parse and flag terms, while seasoned attorneys conduct detailed reviews and strategic negotiations.",
    },
    {
      num: "03",
      title: "SLA-Guaranteed Execution",
      desc: "Fast turnaround times benchmarked against agreed SLAs, complete with status tracking and escalation protocols.",
    },
    {
      num: "04",
      title: "Continuous Intelligence",
      desc: "Data from every transaction feeds back into executive dashboards, providing General Counsels with macro visibility into cycle times and risks.",
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-28 border-b border-[#e4dcc9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#032635]/60 block mb-2">
            The Delivery Model
          </span>
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-black text-[#032635] tracking-tight">
            How we deliver dependable quality at scale
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed font-normal">
            A structured, transparent methodology designed to integrate seamlessly into your existing legal operations.
          </p>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-[#f4efe2] rounded-2xl p-7 border border-[#e4dcc9] hover:border-[#b4dff7] transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl font-black text-[#b4dff7] block mb-4">
                  {step.num}
                </span>
                <h3 className="text-lg font-bold text-[#032635] leading-snug mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-[#032635] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b4dff7] block mb-2">
              Flexible Engagement Models
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Looking for a tailored delivery model for your team?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base mt-2 font-normal">
              From dedicated offshore attorney pods to fixed-scope contract migrations, we customize engagement structures to match your operational rhythms.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] font-bold text-sm sm:text-base shadow-md transition-all active:scale-[0.98]"
            >
              <span>Explore Engagement Options</span>
              <span>→</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
