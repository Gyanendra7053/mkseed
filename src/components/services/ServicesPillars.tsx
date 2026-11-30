"use client";

import { useState } from "react";
import Link from "next/link";

export default function ServicesPillars() {
  const [activeTab, setActiveTab] = useState<string>("contracts");

  const pillars = [
    {
      id: "contracts",
      title: "Contract Solutions & CLM",
      badge: "Contract Lifecycle Management",
      tagline: "End-to-end contract agility with playbook standardization and AI acceleration",
      description:
        "Accelerate drafting, negotiation, abstraction, and repository management. We eliminate deal bottlenecks, standardize risk thresholds across templates, and ensure airtight compliance.",
      metrics: [
        { label: "60%+ Faster Turnaround", detail: "On standard commercial agreements and vendor MSAs" },
        { label: "100% Attorney Oversight", detail: "Defensible human-in-the-loop review methodology" },
      ],
      capabilities: [
        {
          name: "AI-Powered Contract Review & Redlining",
          desc: "Multi-point playbook review for NDAs, SaaS MSAs, DPAs, and procurement terms with instant clause risk scoring.",
        },
        {
          name: "Contract Data Migration & Repository Cleanup",
          desc: "Audit legacy agreements, extract structured metadata, identify missing signatures, and structure data for new CLM systems.",
        },
        {
          name: "CLM Platform Implementation & Adoption",
          desc: "Certified implementation for Ironclad, SirionLabs, Agiloft, and Conga—from workflow mapping to full user rollout.",
        },
        {
          name: "Obligation & Abstract Analysis",
          desc: "Comprehensive extraction of indemnity caps, termination dates, renewal triggers, and non-standard commitments.",
        },
      ],
    },
    {
      id: "legal-ops",
      title: "Legal Operations & Analytics",
      badge: "Operational Scale",
      tagline: "Empower in-house teams with agile virtual talent, litigation support, and deep analytics",
      description:
        "Extend your department's capacity without increasing permanent headcount. Our virtual attorney teams, legal researchers, and ops analysts streamline intake, matter management, and litigation workflows.",
      metrics: [
        { label: "2x Lower Cost", detail: "Predictable fixed-fee model compared to traditional outside counsel" },
        { label: "Real-Time Visibility", detail: "Spend analytics and matter cycle dashboards for General Counsels" },
      ],
      capabilities: [
        {
          name: "Virtual Attorney & Paralegal Extension",
          desc: "Flexible, dedicated legal professionals embedded directly into your internal teams for daily matter handling.",
        },
        {
          name: "Litigation Management & Discovery Support",
          desc: "Pleadings drafting, responses to written discovery, deposition summaries, privilege logs, and comprehensive review.",
        },
        {
          name: "Multi-Jurisdiction Legal Research",
          desc: "In-depth statutory memos, 50-state surveys, regulatory briefings, and precedent case analysis.",
        },
        {
          name: "Legal Spend & Vendor Analytics",
          desc: "Outside counsel rate audits, billable guideline enforcement, and operational efficiency benchmarking.",
        },
      ],
    },
    {
      id: "compliance",
      title: "Compliance & Risk Governance",
      badge: "Regulatory Adherence",
      tagline: "Stay ahead of statutory mandates and supervisory requirements with zero compliance drift",
      description:
        "Continuous regulatory horizon scanning, communications surveillance, anti-money laundering controls, and data privacy auditing to ensure your enterprise remains continuously audit-ready.",
      metrics: [
        { label: "Zero Compliance Drift", detail: "Real-time surveillance across communication channels" },
        { label: "100% Audit-Ready", detail: "Immutable evidentiary logs and defensible audit trails" },
      ],
      capabilities: [
        {
          name: "FINRA & Supervisory Compliance Services",
          desc: "Supervisory review of broker-dealer electronic communications, advertising filings, and registered rep surveillance.",
        },
        {
          name: "AML & Sanctions Screening",
          desc: "Comprehensive customer due diligence (CDD), enhanced due diligence (EDD), and automated OFAC screening workflows.",
        },
        {
          name: "Data Privacy & AI Governance",
          desc: "Audits for GDPR, CCPA/CPRA, and enterprise AI compliance frameworks to mitigate regulatory liabilities.",
        },
        {
          name: "Statutory Policy Harmonization",
          desc: "Multi-state and international policy alignment, employee handbook updates, and global compliance tracking.",
        },
      ],
    },
    {
      id: "applied-ai",
      title: "Legal AI-as-a-Service",
      badge: "Applied Intelligence",
      tagline: "Turn generative AI potential into defensible enterprise legal workflows",
      description:
        "We build custom prompt reasoning architectures, vector search systems, and human-in-the-loop review layers tailored specifically to legal practice standards and institutional risk tolerances.",
      metrics: [
        { label: "70% Cycle Reduction", detail: "On high-volume routine document evaluations" },
        { label: "Defensible Outputs", detail: "Grounding in approved playbooks with zero hallucination exposure" },
      ],
      capabilities: [
        {
          name: "Custom Legal Prompt Engineering",
          desc: "Domain-tailored prompt strategies and few-shot reasoning layers tuned to client-specific risk thresholds.",
        },
        {
          name: "AI-Powered NDA Automation Platform",
          desc: "Proprietary solution built for Private Equity firms and corporate dealmakers to negotiate non-disclosure agreements in minutes.",
        },
        {
          name: "Automated Matter Intake & Triage Agents",
          desc: "AI agents that categorize inbound legal requests, check conflicts, extract key facts, and route to the correct attorney.",
        },
        {
          name: "Human-in-the-Loop Quality Assurance",
          desc: "Rigorous attorney verification workflows that validate model reasoning before legal deliverables are finalized.",
        },
      ],
    },
  ];

  const currentPillar = pillars.find((p) => p.id === activeTab) || pillars[0];

  return (
    <section id="service-pillars" className="bg-[#f7f4ed] py-20 sm:py-28 border-b border-[#e8e4d8] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-4xl mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#072533]/60 block mb-2">
            Our Core Pillars
          </span>
          <div className="w-12 h-1 bg-[#8ee0f5] rounded-full mb-4" />

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#072533] tracking-tight leading-[1.18]">
            Comprehensive services tailored for corporate legal departments and law firms
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Choose a practice area below to explore how our hybrid model of legal expertise and applied technology delivers measurable outcomes.
          </p>
        </div>

        {/* Pillar Selection Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
          {pillars.map((pillar) => {
            const isActive = pillar.id === activeTab;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveTab(pillar.id)}
                className={`text-left p-5 rounded-2xl transition-all duration-200 cursor-pointer border flex flex-col justify-between ${
                  isActive
                    ? "bg-[#072533] text-white border-[#072533] shadow-lg ring-2 ring-[#8ee0f5]/50 scale-[1.01]"
                    : "bg-white text-[#072533] border-[#e8e4d8] hover:border-[#8ee0f5] hover:bg-white/90 shadow-xs"
                }`}
              >
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mb-2 ${
                      isActive ? "bg-white/10 text-[#8ee0f5]" : "bg-[#f7f4ed] text-[#072533]/70"
                    }`}
                  >
                    {pillar.badge}
                  </span>
                  <h3 className="font-bold text-base sm:text-[17px] leading-snug">
                    {pillar.title}
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs font-bold">
                  <span className={isActive ? "text-[#8ee0f5]" : "text-slate-500"}>
                    {isActive ? "Active View" : "Explore →"}
                  </span>
                  {isActive && <div className="w-2 h-2 rounded-full bg-[#8ee0f5]" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Pillar Container */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e8e4d8] shadow-xl">
          
          {/* Top Info Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-slate-100">
            <div className="lg:col-span-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#ea580c] block mb-1">
                {currentPillar.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#072533] tracking-tight">
                {currentPillar.title}
              </h3>
              <p className="text-base sm:text-[17px] font-semibold text-[#0c445c] mt-1.5">
                {currentPillar.tagline}
              </p>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                {currentPillar.description}
              </p>
            </div>

            {/* Metrics column */}
            <div className="lg:col-span-4 bg-[#f7f4ed] rounded-2xl p-6 border border-[#e8e4d8] space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#072533]/70 block">
                Measurable Impact
              </span>
              {currentPillar.metrics.map((m, idx) => (
                <div key={idx} className="border-t border-[#e8e4d8]/80 pt-3 first:border-none first:pt-0">
                  <p className="text-lg font-black text-[#072533]">{m.label}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Capabilities Grid */}
          <div className="mt-8">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#072533]/60 mb-6">
              Specific Capabilities &amp; Deliverables
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentPillar.capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="bg-[#faf9f5] rounded-2xl p-6 border border-[#e8e4d8] hover:border-[#8ee0f5] transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#072533] text-[#8ee0f5] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      0{i + 1}
                    </div>
                    <div>
                      <h5 className="font-bold text-base text-[#072533]">
                        {cap.name}
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pillar CTA Bottom Bar */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500 font-medium">Ready to discuss your requirements?</p>
              <p className="text-sm font-bold text-[#072533]">Talk directly with our practice directors</p>
            </div>
            
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#072533] hover:bg-[#0c445c] text-white font-bold text-xs sm:text-sm transition-all shadow-sm"
            >
              <span>Consult on {currentPillar.title}</span>
              <span>→</span>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
