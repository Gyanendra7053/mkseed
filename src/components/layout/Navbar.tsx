"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    { label: "Home", href: "/" },
    {
      label: "Who we are",
      href: "#who-we-are",
      hasDropdown: true,
      items: [
        { label: "About LegalEase", href: "#about" },
        { label: "Leadership Team", href: "#leadership" },
        { label: "Our Approach", href: "#approach" },
        { label: "Why Choose Us", href: "#why-us" },
      ],
    },
    {
      label: "Solutions",
      href: "#solutions",
      hasDropdown: true,
      items: [
        { label: "Contract Lifecycle Management (CLM)", href: "#clm" },
        { label: "Legal Operations & Transformation", href: "#legal-ops" },
        { label: "Litigation Support & eDiscovery", href: "#litigation" },
        { label: "Regulatory & Compliance", href: "#compliance" },
      ],
    },
    {
      label: "Products",
      href: "#products",
      hasDropdown: true,
      items: [
        { label: "Legal AI Assistants", href: "#ai-assistants" },
        { label: "Contract Analytics & Intelligence", href: "#contract-analytics" },
        { label: "Document Automation", href: "#document-automation" },
      ],
    },
    {
      label: "Industries",
      href: "#industries",
      hasDropdown: true,
      items: [
        { label: "Banking & Financial Services", href: "#banking" },
        { label: "Healthcare & Life Sciences", href: "#healthcare" },
        { label: "Technology & Software", href: "#tech" },
        { label: "Energy & Infrastructure", href: "#energy" },
      ],
    },
    {
      label: "Resources",
      href: "#resources",
      hasDropdown: true,
      items: [
        { label: "Case Studies", href: "#case-studies" },
        { label: "Whitepapers & Reports", href: "#whitepapers" },
        { label: "Insights & Blog", href: "#blog" },
        { label: "Webinars & Events", href: "#webinars" },
      ],
    },
    { label: "Careers", href: "#careers" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Sunburst Icon */}
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8 text-[#f7931e] group-hover:rotate-12 transition-transform duration-300"
              >
                {/* 12 radial sunburst rays */}
                <line x1="16" y1="2" x2="16" y2="7" stroke="#f7931e" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="16" y1="25" x2="16" y2="30" stroke="#f7931e" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="2" y1="16" x2="7" y2="16" stroke="#f7931e" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="25" y1="16" x2="30" y2="16" stroke="#f7931e" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="6.1" y1="6.1" x2="9.6" y2="9.6" stroke="#f7931e" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="22.4" y1="22.4" x2="25.9" y2="25.9" stroke="#f7931e" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="6.1" y1="25.9" x2="9.6" y2="22.4" stroke="#f7931e" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="22.4" y1="9.6" x2="25.9" y2="6.1" stroke="#f7931e" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="16" cy="16" r="3.2" fill="#f7931e" />
              </svg>
            </div>

            {/* Typography */}
            <div className="flex flex-col leading-none">
              <div className="flex items-baseline gap-0.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[#112437]">
                  LEGALEASE
                </span>
                <span className="text-xs font-semibold text-[#f7931e]">®</span>
              </div>
              <span className="text-[9px] font-bold tracking-[0.22em] text-[#6b7c93] uppercase">
                SOLUTIONS LLC
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1.5 text-[15px] font-medium transition-colors py-2 ${
                    item.label === "Home"
                      ? "text-[#112437] font-semibold"
                      : "text-[#334155] hover:text-[#f7931e]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <svg
                      className="w-3.5 h-3.5 text-gray-500 transition-transform group-hover:translate-y-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.hasDropdown && activeDropdown === item.label && (
                  <div className="absolute left-0 mt-1 w-64 rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    {item.items?.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-gray-700 hover:bg-[#fff6ea] hover:text-[#f7931e] transition-colors"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#f7931e] hover:bg-[#e08212] text-white text-sm font-semibold tracking-wide shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
            >
              Contact us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="#contact"
              className="sm:hidden px-4 py-2 rounded-full bg-[#f7931e] text-white text-xs font-semibold"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-gray-50 pb-2">
              <Link
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-medium text-gray-800 py-2"
              >
                <span>{item.label}</span>
                {item.hasDropdown && <span className="text-xs text-gray-400">▾</span>}
              </Link>
              {item.hasDropdown && (
                <div className="pl-4 space-y-1.5 mt-1">
                  {item.items?.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-xs text-gray-600 hover:text-[#f7931e] py-1"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3">
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 rounded-full bg-[#f7931e] text-white font-semibold text-sm"
            >
              Contact us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
