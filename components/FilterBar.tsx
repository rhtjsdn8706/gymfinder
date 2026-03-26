"use client";

const AREAS = ["전체", "일산동구", "일산서구", "덕양구"] as const;

interface FilterBarProps {
  selectedArea: string;
  is24h: boolean;
  hasPT: boolean;
  onAreaChange: (area: string) => void;
  onIs24hChange: (v: boolean) => void;
  onHasPTChange: (v: boolean) => void;
  resultCount: number;
}

export default function FilterBar({
  selectedArea,
  is24h,
  hasPT,
  onAreaChange,
  onIs24hChange,
  onHasPTChange,
  resultCount,
}: FilterBarProps) {
  return (
    <div className="sticky top-16 z-30 border-b border-card-border bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 py-4">
        {/* Area tabs */}
        <div className="mb-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {AREAS.map((area) => (
            <button
              key={area}
              onClick={() => onAreaChange(area === "전체" ? "" : area)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                (area === "전체" && !selectedArea) || area === selectedArea
                  ? "bg-forest text-white shadow-sm"
                  : "bg-white text-charcoal border border-card-border hover:border-forest/30 hover:text-forest"
              }`}
            >
              {area}
            </button>
          ))}
        </div>

        {/* Toggle filters + count */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => onIs24hChange(!is24h)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                is24h
                  ? "bg-sage/20 text-forest border border-sage"
                  : "bg-white text-warm-gray border border-card-border hover:border-forest/30"
              }`}
            >
              24시
            </button>
            <button
              onClick={() => onHasPTChange(!hasPT)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                hasPT
                  ? "bg-sage/20 text-forest border border-sage"
                  : "bg-white text-warm-gray border border-card-border hover:border-forest/30"
              }`}
            >
              PT
            </button>
          </div>
          <span className="text-xs text-warm-gray">
            <span className="font-display font-semibold text-charcoal">{resultCount}</span>곳
          </span>
        </div>
      </div>
    </div>
  );
}
