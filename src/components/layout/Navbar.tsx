"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "About", href: "/#about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Insights", href: "/insights" },
    { label: "Blogs", href: "/blogs" },
    { label: "Careers", href: "/careers" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#032635]/95 backdrop-blur-md border-b border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-colors">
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
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-7">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[15px] font-medium text-slate-200 hover:text-[#b4dff7] transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] text-sm font-bold tracking-wide shadow-sm hover:shadow-[#b4dff7]/25 transition-all active:scale-[0.98]"
            >
              <span>Contact Us</span>
              <span className="font-bold text-base leading-none">→</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="/contact"
              className="sm:hidden px-4 py-2 rounded-full bg-[#b4dff7] text-[#032635] text-xs font-bold"
            >
              Contact Us →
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
        <div className="lg:hidden border-t border-white/10 bg-[#032635] px-4 pt-3 pb-6 space-y-1 shadow-2xl">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-white/5 py-1">
              <Link
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-slate-200 hover:text-[#b4dff7] py-2 transition-colors"
              >
                {item.label}
              </Link>
            </div>
          ))}
          <div className="pt-3">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full text-center py-3 rounded-full bg-[#b4dff7] hover:bg-[#cbe9fa] text-[#032635] font-bold text-sm shadow-md transition-colors"
            >
              <span>Contact Us</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
