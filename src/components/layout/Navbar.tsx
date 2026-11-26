"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    { label: "About", href: "#about" },
    {
      label: "Services",
      href: "#services",
      hasDropdown: true,
      items: [
        { label: "Contract Management", href: "#clm" },
        { label: "Legal Operations", href: "#legal-ops" },
        { label: "Compliance & Risk", href: "#compliance" },
        { label: "Business Support", href: "#business-support" },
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
      label: "Insights",
      href: "#insights",
      hasDropdown: true,
      items: [
        { label: "Case Studies", href: "#case-studies" },
        { label: "Whitepapers & Reports", href: "#whitepapers" },
        { label: "Insights & Blog", href: "#blog" },
      ],
    },
    { label: "Careers", href: "#careers" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#072533]/95 backdrop-blur-md border-b border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Brand Logo */}
            <div className="relative w-9 h-9 rounded-lg overflow-hidden shadow-xs border border-white/20 shrink-0">
              <Image
                src="/Logo.jpg"
                alt="M&K SEED Logo"
                fill
                sizes="36px"
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>

            {/* Typography */}
            <span className="text-xl sm:text-[22px] font-black tracking-wider text-white">
              M&amp;K SEED GLOBAL
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-9">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1.5 text-[15px] font-medium text-slate-200 hover:text-[#8ee0f5] transition-colors py-2"
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <svg
                      className="w-3.5 h-3.5 text-slate-400 transition-transform group-hover:translate-y-0.5"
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
                  <div className="absolute left-0 mt-1 w-64 rounded-xl bg-[#092f42] border border-white/15 p-2 shadow-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-150 backdrop-blur-md">
                    {item.items?.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-[#8ee0f5] transition-colors"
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
              className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-[#8ee0f5] hover:bg-[#a6eaf9] text-[#072533] text-sm font-bold tracking-wide shadow-sm hover:shadow-cyan-500/20 transition-all active:scale-[0.98]"
            >
              <span>Contact Us</span>
              <span className="text-base leading-none">→</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="#contact"
              className="sm:hidden px-4 py-2 rounded-full bg-[#8ee0f5] text-[#072533] text-xs font-bold"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none"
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
        <div className="lg:hidden border-t border-white/10 bg-[#072533] px-4 pt-3 pb-6 space-y-2 shadow-2xl">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-white/10 pb-2">
              <Link
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-medium text-slate-200 py-2"
              >
                <span>{item.label}</span>
                {item.hasDropdown && <span className="text-xs text-slate-400">▾</span>}
              </Link>
              {item.hasDropdown && (
                <div className="pl-4 space-y-1.5 mt-1">
                  {item.items?.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-xs text-slate-300 hover:text-[#8ee0f5] py-1"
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
              className="block w-full text-center py-3 rounded-full bg-[#8ee0f5] text-[#072533] font-bold text-sm shadow-md"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
