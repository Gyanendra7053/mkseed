"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

export default function ContactSection() {
  const [service, setService] = useState<string>("Litigation Management & Support");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const services = [
    "Select a service",
    "Contract Services",
    "Compliance & Risk",
    "Mk seed Operations & Analytics",
    "Litigation Management & Support",
    "Mk seed AI-as-a-Service",
    "General Inquiry",
  ];

  // Close dropdown when clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // 10MB limit
      if (file.size > 10 * 1024 * 1024) {
        alert("File size exceeds 10MB limit.");
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) {
      alert("Please provide your company name.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setCompanyName("");
    setPhone("");
    setDescription("");
    setSelectedFile(null);
    setService("Litigation Management & Support");
    setSubmitted(false);
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] bg-[#032635] text-white overflow-hidden py-12 sm:py-16 lg:py-20">
      {/* Decorative organic background curved shapes */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
        <svg
          className="absolute -top-32 -right-40 w-[680px] h-[680px] text-[#021b26] opacity-60"
          viewBox="0 0 600 600"
          fill="currentColor"
        >
          <path d="M300,50 C450,20 560,140 540,300 C520,460 400,570 250,540 C100,510 30,390 50,240 C70,90 150,80 300,50 Z" />
        </svg>
        <svg
          className="absolute top-1/2 -right-20 w-[500px] h-[500px] text-[#053347] opacity-40 blur-2xl"
          viewBox="0 0 600 600"
          fill="currentColor"
        >
          <circle cx="300" cy="300" r="280" />
        </svg>
        <svg
          className="absolute -bottom-24 -left-32 w-[600px] h-[600px] text-[#021b26] opacity-70"
          viewBox="0 0 600 600"
          fill="currentColor"
        >
          <path d="M200,80 C360,30 520,120 540,280 C560,440 430,550 260,560 C90,570 20,440 10,290 C0,140 40,130 200,80 Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Badges, Title, Subheading, and Enterprise Metrics */}
          <div className="lg:col-span-5 flex flex-col justify-center pt-2 sm:pt-4">
            
            {/* 6 Trust Badges Row */}
            <div className="flex items-center flex-wrap gap-2 sm:gap-2.5 mb-8">
              {/* 1. Clutch Hexagon */}
              <div className="bg-[#032635] border border-[#b4dff7]/40 rounded-lg px-2 py-1 shadow-sm flex flex-col items-center justify-center min-w-[58px] h-[48px] text-center">
                <span className="text-[7px] text-slate-300 font-bold uppercase tracking-tight leading-none">
                  TOP PROVIDER
                </span>
                <span className="text-[10px] font-black tracking-tight text-white leading-tight">
                  Clutch
                </span>
                <div className="flex text-[#b4dff7] text-[6.5px] leading-none mt-0.5">
                  ★★★★★
                </div>
              </div>

              {/* 2. GoodFirms */}
              <div className="bg-white rounded-lg px-2.5 py-1 shadow-sm flex flex-col items-center justify-center min-w-[72px] h-[48px] text-center">
                <span className="text-[7.5px] font-extrabold tracking-wider text-slate-800 uppercase leading-none">
                  EXCELLENT
                </span>
                <div className="flex text-[#032635] text-[8px] leading-tight my-0.5">
                  ★★★★★
                </div>
                <span className="text-[8px] font-bold text-[#08435c] leading-none">
                  GoodFirms
                </span>
              </div>

              {/* 3. Best Performer 2026 */}
              <div className="bg-[#053347] border border-sky-400/50 rounded-lg px-2 py-1 shadow-sm flex flex-col items-center justify-center min-w-[62px] h-[48px] text-center">
                <span className="text-[6.5px] font-bold text-sky-300 uppercase tracking-tight leading-none">
                  SourceForge
                </span>
                <span className="text-[7.5px] font-extrabold text-white leading-tight mt-0.5">
                  Best Performer
                </span>
                <span className="text-[7px] font-semibold text-[#b4dff7] leading-none mt-0.5">
                  2026
                </span>
              </div>

              {/* 4. Inc. Power Partner */}
              <div className="bg-white rounded-lg px-2 py-1 shadow-sm flex flex-col items-center justify-center min-w-[78px] h-[48px] text-center">
                <span className="text-[7.5px] font-black text-slate-900 leading-none">
                  Inc. Power Partner
                </span>
                <span className="text-[7px] font-bold text-[#08435c] leading-none mt-0.5">
                  2026
                </span>
                <span className="text-[6.5px] font-medium text-slate-500 leading-none mt-0.5">
                  Mk seed Services
                </span>
              </div>

              {/* 5. Supporting Sponsor MMW */}
              <div className="bg-[#f4efe2] border border-[#b4dff7] rounded-lg px-2 py-1 shadow-sm flex flex-col items-center justify-center min-w-[64px] h-[48px] text-center">
                <span className="text-[6px] font-bold text-[#032635] uppercase leading-none">
                  Supporting Sponsor
                </span>
                <span className="text-[11px] font-black text-[#032635] leading-tight my-0.5">
                  MMW
                </span>
                <span className="text-[6.5px] font-bold text-[#08435c] leading-none">
                  2026
                </span>
              </div>

              {/* 6. Tech Breakthrough Awards */}
              <div className="bg-[#053347] border border-sky-300/60 rounded-lg px-2 py-1 shadow-sm flex flex-col items-center justify-center min-w-[74px] h-[48px] text-center">
                <span className="text-[6px] font-black text-sky-200 tracking-wider uppercase leading-none">
                  TECH
                </span>
                <span className="text-[5.5px] font-bold text-white uppercase leading-none mt-0.5">
                  BREAKTHROUGH
                </span>
                <span className="text-[6.5px] font-extrabold text-[#b4dff7] leading-none mt-0.5">
                  AWARDS 2026
                </span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#b4dff7] leading-[1.15]">
              Contact Mk seed
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="mt-5 text-base sm:text-lg text-slate-200/95 leading-relaxed font-normal max-w-xl">
              Tell us what your team is trying to solve, scale, or improve. We&apos;ll connect you with the right team across contracts, compliance, Mk seed operations, and Mk seed AI to explore the best way to support your requirements.
            </p>

            {/* 3 Metrics Box */}
            <div className="mt-10 rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-md p-6 sm:p-7 shadow-lg">
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15 gap-6 sm:gap-0">
                
                {/* Metric 1 */}
                <div className="sm:pr-5 flex flex-col justify-center">
                  <span className="text-3xl sm:text-4xl font-black text-[#b4dff7] tracking-tight">
                    20+
                  </span>
                  <span className="text-xs sm:text-[13px] text-slate-300 font-medium leading-snug mt-2">
                    Years of enterprise scale delivery
                  </span>
                </div>

                {/* Metric 2 */}
                <div className="pt-6 sm:pt-0 sm:px-5 flex flex-col justify-center">
                  <span className="text-3xl sm:text-4xl font-black text-[#b4dff7] tracking-tight">
                    90%
                  </span>
                  <span className="text-xs sm:text-[13px] text-slate-300 font-medium leading-snug mt-2">
                    Client retention rate
                  </span>
                </div>

                {/* Metric 3 */}
                <div className="pt-6 sm:pt-0 sm:pl-5 flex flex-col justify-center">
                  <span className="text-3xl sm:text-4xl font-black text-[#b4dff7] tracking-tight">
                    50%
                  </span>
                  <span className="text-xs sm:text-[13px] text-slate-300 font-medium leading-snug mt-2">
                    Publicly listed and Fortune 500 clients
                  </span>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Contact Us Card / Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-slate-100 text-slate-800">
              
              {submitted ? (
                /* Success Message State */
                <div className="py-12 text-center animate-in fade-in duration-300">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl shadow-inner">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Message Received!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you for reaching out. We&apos;ve routed your inquiry to our {service !== "Select a service" ? service : "Mk seed"} specialists. You will hear back from us shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] font-bold text-sm shadow-md transition-all active:scale-98"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                /* Interactive Contact Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Service Selector Dropdown */}
                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 text-slate-700 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-[#b4dff7]/50"
                      aria-haspopup="listbox"
                      aria-expanded={dropdownOpen}
                    >
                      <span className={service === "Select a service" ? "text-slate-400" : "text-slate-800 font-semibold"}>
                        {service}
                      </span>
                      <svg
                        className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Dark/Slate Dropdown Flyout Menu matching screenshot */}
                    {dropdownOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1 z-30 bg-[#2d3748] rounded-xl shadow-2xl py-2 border border-slate-600 animate-in fade-in zoom-in-95 duration-150">
                        {services.map((item) => {
                          const isSelected = item === service;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => {
                                setService(item);
                                setDropdownOpen(false);
                              }}
                              className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-[#1a202c] hover:text-white flex items-center gap-2 transition-colors"
                            >
                              <span className="w-4 text-[#b4dff7] font-bold text-xs">
                                {isSelected ? "✓" : ""}
                              </span>
                              <span className={isSelected ? "font-bold text-white" : ""}>
                                {item}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Row 1: Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-[#032635] focus:ring-2 focus:ring-[#b4dff7]/50 transition"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="your@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-[#032635] focus:ring-2 focus:ring-[#b4dff7]/50 transition"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company Name* & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                        Company Name*
                      </label>
                      <input
                        type="text"
                        placeholder="e.g ACMP Corp"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-[#032635] focus:ring-2 focus:ring-[#b4dff7]/50 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                        Phone number
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-[#032635] focus:ring-2 focus:ring-[#b4dff7]/50 transition"
                      />
                    </div>
                  </div>

                  {/* Row 3: Description Textarea */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                      Description
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us what you are looking to solve or improve....."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-[#032635] focus:ring-2 focus:ring-[#b4dff7]/50 transition resize-y"
                    />
                  </div>

                  {/* Upload File Section */}
                  <div className="pt-1">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.zip"
                    />
                    <div className="flex items-center flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
                      >
                        <svg
                          className="w-4 h-4 text-slate-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                          />
                        </svg>
                        <span>Upload File</span>
                      </button>
                      <span className="text-xs text-slate-500">
                        {selectedFile ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                            <span>{selectedFile.name} ({(selectedFile.size / 1024).toFixed(0)} KB)</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedFile(null);
                              }}
                              className="text-red-500 hover:text-red-700 ml-1 text-sm font-bold"
                              title="Remove file"
                            >
                              ✕
                            </button>
                          </span>
                        ) : (
                          "Max file size 10MB."
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Consent Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-[#032635] cursor-pointer"
                      />
                      <span>
                        I agree to receive occasional emails from Mk seed with content, company, and solutions updates. To learn how we handle your data, read our{" "}
                        <Link href="#privacy" className="text-[#08435c] hover:underline font-medium">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3 flex justify-center">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto min-w-[200px] px-10 py-3 rounded-xl bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all active:scale-98 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* Floating Chat Bubble Button at bottom right */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          type="button"
          onClick={() => setChatOpen(!chatOpen)}
          aria-label="Open chat assistant"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all group"
        >
          {chatOpen ? (
            <svg className="w-6 h-6 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 text-[#032635] drop-shadow-sm group-hover:scale-110 transition-transform"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z" />
            </svg>
          )}
        </button>

        {/* Quick Chat Popup / Help card */}
        {chatOpen && (
          <div className="absolute bottom-16 right-0 w-80 sm:w-88 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 text-slate-800 animate-in fade-in slide-in-from-bottom-3 duration-200">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <div className="w-9 h-9 rounded-full bg-[#b4dff7] text-[#032635] font-black flex items-center justify-center text-xs shadow-sm">
                MK
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Mk seed Solutions Assistant</h4>
                <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online now
                </p>
              </div>
            </div>
            <div className="py-3 text-xs text-slate-600 leading-relaxed">
              Hello! Looking for contract lifecycle support, compliance monitoring, or litigation assistance? Fill out the form or chat directly with our solutions advisory team.
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Typical reply: &lt; 15 mins</span>
              <a
                href="mailto:contact@example.com"
                className="text-[#08435c] font-bold hover:underline"
              >
                contact@example.com
              </a>
            </div>
          </div>
        )}
      </div>

    </section>
  );
}
