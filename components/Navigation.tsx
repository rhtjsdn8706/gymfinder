"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface NavigationProps {
  transparent?: boolean;
}

export default function Navigation({ transparent = false }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!transparent) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  const bg = scrolled
    ? "bg-white/95 backdrop-blur-md border-b border-card-border shadow-sm"
    : "bg-transparent";
  const textColor = scrolled ? "text-charcoal" : "text-white";
  const logoColor = scrolled ? "text-forest" : "text-white";

  return (
    <nav className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${bg}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className={`font-display text-xl font-bold tracking-tight transition-colors ${logoColor}`}
        >
          GymFinder
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-8 sm:flex">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-sage ${textColor}`}
          >
            홈
          </Link>
          <Link
            href="/search"
            className={`text-sm font-medium transition-colors hover:text-sage ${textColor}`}
          >
            검색
          </Link>
          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors hover:text-sage ${textColor}`}
          >
            문의
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`sm:hidden ${textColor}`}
          aria-label="메뉴"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="border-t border-card-border bg-white/95 backdrop-blur-md sm:hidden">
          <div className="flex flex-col px-6 py-4 gap-3">
            <Link href="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-charcoal py-2">홈</Link>
            <Link href="/search" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-charcoal py-2">검색</Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-charcoal py-2">문의</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
