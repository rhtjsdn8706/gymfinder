"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Gym } from "@/lib/types";
import Navigation from "@/components/Navigation";
import FilterBar from "@/components/FilterBar";
import GymCard from "@/components/GymCard";
import Link from "next/link";

interface SearchContentProps {
  gyms: Gym[];
  initialArea: string;
  initialIs24h: boolean;
  initialHasPT: boolean;
}

export default function SearchContent({
  gyms,
  initialArea,
  initialIs24h,
  initialHasPT,
}: SearchContentProps) {
  const router = useRouter();
  const [selectedArea, setSelectedArea] = useState(initialArea);
  const [is24h, setIs24h] = useState(initialIs24h);
  const [hasPT, setHasPT] = useState(initialHasPT);

  // Sync URL params on filter change
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedArea) params.set("area", selectedArea);
    if (is24h) params.set("is24h", "true");
    if (hasPT) params.set("pt", "true");
    const qs = params.toString();
    router.replace(`/search${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [selectedArea, is24h, hasPT, router]);

  const filtered = useMemo(() => {
    return gyms.filter((gym) => {
      if (selectedArea && gym.area !== selectedArea) return false;
      if (is24h && !gym.is24h) return false;
      if (hasPT && !gym.tags.includes("PT")) return false;
      return true;
    });
  }, [gyms, selectedArea, is24h, hasPT]);

  return (
    <main className="min-h-screen bg-ivory">
      <Navigation />

      {/* Header */}
      <div className="bg-forest px-6 pb-8 pt-24 md:pb-12 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold text-white md:text-4xl">
            {selectedArea ? (
              <>
                <span className="text-sage">{selectedArea}</span> 헬스장
              </>
            ) : (
              "고양시 헬스장"
            )}
          </h1>
          <p className="mt-2 text-sm text-white/60">
            가격, 시설, 운영시간을 비교해보세요
          </p>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        selectedArea={selectedArea}
        is24h={is24h}
        hasPT={hasPT}
        onAreaChange={setSelectedArea}
        onIs24hChange={setIs24h}
        onHasPTChange={setHasPT}
        resultCount={filtered.length}
      />

      {/* Results */}
      <div className="mx-auto max-w-6xl px-6 py-8 md:py-12">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((gym, i) => (
              <GymCard
                key={gym.id}
                gym={gym}
                featured={i === 0 && filtered.length >= 3}
              />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cream">
              <svg className="h-10 w-10 text-warm-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold text-charcoal">
              조건에 맞는 헬스장이 없습니다
            </h3>
            <p className="mb-6 text-sm text-warm-gray">
              필터를 변경하거나 다른 지역을 선택해보세요
            </p>
            <button
              onClick={() => {
                setSelectedArea("");
                setIs24h(false);
                setHasPT(false);
              }}
              className="rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-forest/90"
            >
              필터 초기화
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-card-border bg-cream px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="font-display text-sm font-bold text-forest">
            GymFinder
          </Link>
          <p className="text-xs text-warm-gray">
            &copy; 2025 짐파인더. 고양시 헬스장 비교 플랫폼.
          </p>
        </div>
      </footer>
    </main>
  );
}
