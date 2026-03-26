"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const containerRef = useRef<HTMLSectionElement>(null);
  const [query, setQuery] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const progress = Math.min(
        Math.max(-rect.top / (rect.height * 0.6), 0),
        1
      );
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/search?area=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <section
      ref={containerRef}
      className="relative h-[200vh]"
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0">
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(135deg, #1a2e1a 0%, #2D6A4F 40%, #1a3a2a 70%, #0a1a0a 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, #52B788 1px, transparent 1px), radial-gradient(circle at 75% 75%, #52B788 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Dark overlay — fades in with scroll */}
        <div
          className="absolute inset-0 bg-black transition-opacity duration-100"
          style={{ opacity: scrollProgress * 0.65 }}
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <p
            className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-sage transition-opacity duration-300 md:text-base"
            style={{ opacity: 1 - scrollProgress * 1.5 }}
          >
            고양시 헬스장 비교 플랫폼
          </p>
          <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            나에게 맞는
            <br />
            <span className="text-sage">헬스장</span>을 찾아보세요
          </h1>
          <p
            className="mb-12 max-w-lg text-base text-white/60 transition-opacity duration-300 md:text-lg"
            style={{ opacity: 1 - scrollProgress * 1.5 }}
          >
            일산동구 · 일산서구 · 덕양구
            <br className="sm:hidden" />
            {" "}가격, 시설, 운영시간을 한눈에 비교
          </p>

          {/* Search field — fades in with scroll */}
          <div
            className="w-full max-w-xl transition-all duration-200"
            style={{
              opacity: Math.min(scrollProgress * 2.5, 1),
              transform: `translateY(${30 - scrollProgress * 30}px)`,
            }}
          >
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="지역명을 입력하세요 (예: 일산동구)"
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-6 py-4 pr-14 text-white placeholder-white/40 backdrop-blur-md transition-all focus:border-sage focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-sage/30 md:py-5 md:text-lg"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl bg-sage p-2.5 text-white transition-colors hover:bg-forest md:p-3"
                aria-label="검색"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {["일산동구", "일산서구", "덕양구"].map((area) => (
                <button
                  key={area}
                  onClick={() => router.push(`/search?area=${encodeURIComponent(area)}`)}
                  className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/70 transition-all hover:border-sage hover:text-sage"
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Scroll hint — fades out */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 transition-opacity duration-300"
            style={{ opacity: 1 - scrollProgress * 3 }}
          >
            <span className="text-xs tracking-widest">SCROLL</span>
            <div className="h-8 w-[1px] animate-pulse bg-white/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
