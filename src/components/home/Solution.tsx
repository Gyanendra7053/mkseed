"use client";

import { useState } from "react";

export default function Solution() {
  const [activeTab, setActiveTab] = useState<
    "contracts" | "legal-ops" | "compliance" | "legal-ai"
  >("legal-ops");

  const tabs = [
    {
      id: "contracts" as const,
      label: "Contract Solutions",
      icon: (
        <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
        </svg>
      ),
      title: "Contract Lifecycle & Solutions",
      description:
        "Accelerate contract drafting, review, and extraction with AI playbooks and attorney oversight. Eliminate deal bottlenecks, standardize negotiation terms, and ensure airtight risk compliance.",
      pills: [
        "AI-Assisted Contract Review",
        "AI-Accelerated NDA Review",
        "Contract Data Migration",
        "Obligation & Abstract Analysis",
      ],
      stats: [
        { label: "60%+ faster turnaround", subtitle: "On standard deals" },
        { label: "100% attorney oversight", subtitle: "Defensible quality" },
      ],
    },
    {
      id: "legal-ops" as const,
      label: "Legal Operations & Analytics",
      icon: (
        <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z" />
          <path d="M4 20h16v2H4z" />
        </svg>
      ),
      title: "Legal Operations & Analytics",
      description:
        "Handle demanding legal workloads with dependable execution and better operational visibility. Our virtual attorney and litigation support teams extend in-house capabilities, while legal research and analytics strengthen oversight and decision-making.",
      pills: [
        "Virtual Attorney",
        "Legal Research",
        "Legal Analytics & Dashboards",
        "Litigation Management & Support",
      ],
      stats: [
        { label: "2x lower cost", subtitle: "Predictable fixed-fee model" },
        { label: "100% attorney oversight", subtitle: "Quality & institutional trust" },
      ],
    },
    {
      id: "compliance" as const,
      label: "Compliance & Risk",
      icon: (
        <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
        </svg>
      ),
      title: "Compliance & Risk Governance",
      description:
        "Stay ahead of statutory mandates and multi-jurisdiction regulatory obligations with automated communications surveillance, anti-money laundering controls, and data privacy auditing.",
      pills: [
        "FINRA Compliance Services",
        "AML & Sanctions Screening",
        "Data Privacy & AI Governance",
        "Statutory Policy Harmonization",
      ],
      stats: [
        { label: "Zero compliance drift", subtitle: "Continuous surveillance" },
        { label: "100% audit-ready", subtitle: "Full evidentiary trail" },
      ],
    },
    {
      id: "legal-ai" as const,
      label: "Legal AI-as-a-Service",
      icon: (
        <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6 4h12v2H6zm0 14h12v2H6zm-2-4h2v2H4zm0-4h2v2H4zm14 4h2v2h-2zm0-4h2v2h-2zM9 9h6v6H9z" />
          <path d="M20 2H4a2 2 0 00-2 2v16a2 2 0 002 2h16a2 2 0 002-2V4a2 2 0 00-2-2zm0 18H4V4h16v16z" />
        </svg>
      ),
      title: "Legal AI-as-a-Service (Applied AI)",
      description:
        "Translate generative AI potential into defensible enterprise legal workflows. We build custom legal prompts, agentic reasoning layers, and human-in-the-loop review systems tailored to your specific matters.",
      pills: [
        "Custom Legal AI Agents",
        "Workflow Design & Automation",
        "Prompt Logic & Guardrails",
        "Enterprise System Integration",
      ],
      stats: [
        { label: "SOC2 & ISO 27001", subtitle: "Enterprise-grade security" },
        { label: "Human-in-the-loop", subtitle: "Attorney validated models" },
      ],
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[1];

  return (
    <section id="industries" className="bg-[#f4efe2] py-20 sm:py-24 border-t border-[#e4dcc9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Underline */}
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#032635]/60 block">
            Solutions
          </span>
          <div className="w-12 h-1 bg-[#b4dff7] rounded-full mt-2 mb-4" />

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight text-[#032635] leading-[1.2] max-w-5xl">
            AI-powered legal solutions across contracts, compliance, legal ops,
            and litigation workflows
          </h2>
        </div>

        {/* 4 Interactive Solution Tabs */}
        <div className="flex flex-wrap lg:flex-nowrap gap-3 sm:gap-4 mb-8">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[220px] rounded-2xl px-5 py-4 flex items-center justify-center sm:justify-start gap-3 font-bold text-sm sm:text-[15px] transition-all duration-200 cursor-pointer shadow-sm text-left ${
                  isActive
                    ? "bg-[#b4dff7] text-[#032635] shadow-md ring-2 ring-[#b4dff7]/40"
                    : "bg-[#032635] text-white hover:bg-[#073e57]"
                }`}
              >
                <span className={isActive ? "text-[#032635]" : "text-[#b4dff7]"}>
                  {tab.icon}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Big Card */}
        <div className="bg-white border border-[#e4dcc9] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.03)] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content Area (col-span-7) */}
            <div className="lg:col-span-7">
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#b4dff7]/20 flex items-center justify-center text-[#032635]">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z" />
                    <path d="M4 20h16v2H4z" />
                  </svg>
                </div>
                <h3 className="text-2xl sm:text-[26px] font-bold text-[#032635]">
                  {currentTab.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-slate-600 text-base sm:text-[17px] leading-[1.68] max-w-xl mb-9 font-normal">
                {currentTab.description}
              </p>

              {/* 4 Feature Pills in a 2x2 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl">
                {currentTab.pills.map((pill) => (
                  <div
                    key={pill}
                    className="bg-[#edf6fd] hover:bg-[#d8eefb] text-[#032635] font-semibold text-sm sm:text-[15px] px-6 py-3.5 rounded-full text-center transition-colors shadow-xs"
                  >
                    {pill}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual / Metric Diagram Area (col-span-5) */}
            <div className="lg:col-span-5 relative flex items-center justify-center min-h-[300px]">
              
              {/* Decorative Floating Capsules & Elements */}
              <div
                className="pointer-events-none absolute -top-4 right-8 w-24 h-7 rounded-full bg-[#b4dff7] -rotate-35 opacity-70 shadow-md hidden sm:block"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-6 left-6 w-20 h-6 rounded-full bg-[#032635] -rotate-45 opacity-40 hidden sm:block"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-12 left-4 w-9 h-9 rounded-full border-2 border-dashed border-[#b4dff7] flex items-center justify-center opacity-75"
                aria-hidden="true"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#b4dff7]" />
              </div>

              {/* High-Fidelity Operational Hub Graphic Card */}
              <div className="relative w-full max-w-[380px] bg-gradient-to-br from-[#ffffff] to-[#f4efe2] rounded-3xl p-6 sm:p-8 border border-[#e4dcc9] shadow-lg">
                
                <div className="flex items-center justify-between pb-5 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#b4dff7]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Operational Efficiency
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#032635] bg-[#e4f3fc] px-2 py-0.5 rounded-full border border-[#b4dff7]">
                    Live SLA
                  </span>
                </div>

                {/* Workflow Status Visualizer */}
                <div className="my-6 space-y-3.5">
                  <div className="bg-white p-3.5 rounded-xl border border-[#e4dcc9] shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#032635]/10 flex items-center justify-center text-[#032635] text-xs font-bold">
                        1
                      </div>
                      <span className="text-xs font-bold text-slate-800">
                        Matter Intake &amp; AI Triage
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">99.8%</span>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-[#e4dcc9] shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#b4dff7]/30 flex items-center justify-center text-[#032635] text-xs font-bold">
                        2
                      </div>
                      <span className="text-xs font-bold text-slate-800">
                        Attorney Review &amp; Redlining
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">Active</span>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-[#e4dcc9] shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs font-bold">
                        ✓
                      </div>
                      <span className="text-xs font-bold text-slate-800">
                        Institutional Governance &amp; Export
                      </span>
                    </div>
                    <span className="text-[11px] text-emerald-600 font-bold">Done</span>
                  </div>
                </div>

                {/* Floating Metric Badges */}
                <div className="pt-2 flex items-center justify-between gap-3">
                  {/* Badge 1: 2x lower cost */}
                  <div className="bg-[#032635] text-white px-3.5 py-2 rounded-xl shadow-md flex items-center gap-1.5">
                    <span className="text-xs font-black text-[#b4dff7]">
                      {currentTab.stats[0].label.split(" ")[0]}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-200">
                      {currentTab.stats[0].label.split(" ").slice(1).join(" ")}
                    </span>
                  </div>

                  {/* Badge 2: 100% attorney oversight */}
                  <div className="bg-[#032635] text-white px-3.5 py-2 rounded-xl shadow-md flex items-center gap-1.5">
                    <span className="text-xs font-black text-[#b4dff7]">
                      {currentTab.stats[1].label.split(" ")[0]}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-200">
                      {currentTab.stats[1].label.split(" ").slice(1).join(" ")}
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
