"use client";

import Link from "next/link";
import { Gym } from "@/lib/types";

interface GymCardProps {
  gym: Gym;
  featured?: boolean;
}

export default function GymCard({ gym, featured = false }: GymCardProps) {
  return (
    <Link
      href={`/gym/${gym.id}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-card-border bg-white transition-all hover:shadow-lg ${
        featured ? "md:col-span-2 md:flex-row" : ""
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden ${
          featured
            ? "aspect-[16/10] w-full md:aspect-auto md:w-1/2 md:min-h-[320px]"
            : "aspect-[16/10] w-full"
        }`}
      >
        <div
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          style={{
            background: getGradient(gym.id),
          }}
        />
        {/* Overlay badges */}
        <div className="absolute left-4 top-4 flex gap-1.5">
          {gym.is24h && (
            <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-white shadow-sm">
              24시
            </span>
          )}
          {gym.isDemo && (
            <span className="rounded-full bg-black/40 px-2.5 py-1 text-xs text-white/80 backdrop-blur-sm">
              데모
            </span>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-4 pt-12">
          <span className="font-display text-sm font-semibold text-white">
            {gym.priceRange}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={`flex flex-1 flex-col p-5 ${featured ? "md:p-8 md:justify-center" : ""}`}>
        {/* Tags */}
        <div className="mb-3 flex flex-wrap gap-1.5">
          {gym.tags.slice(0, featured ? 5 : 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-forest/8 px-2.5 py-0.5 text-xs font-medium text-forest"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3
          className={`mb-1 font-bold text-charcoal transition-colors group-hover:text-forest ${
            featured ? "text-xl md:text-2xl" : "text-lg"
          }`}
        >
          {gym.name}
        </h3>

        <p className="mb-3 text-sm text-warm-gray">{gym.address}</p>

        <div className="mt-auto flex items-center justify-between border-t border-card-border/50 pt-3">
          <div className="flex items-center gap-3 text-xs text-warm-gray">
            <span className="flex items-center gap-1">
              <ClockIcon />
              {gym.hours}
            </span>
          </div>
          <span className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-charcoal">
            {gym.area}
          </span>
        </div>
      </div>
    </Link>
  );
}

function ClockIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function getGradient(id: string): string {
  const gradients: Record<string, string> = {
    "gym-001": "linear-gradient(135deg, #1a2e1a 0%, #2D6A4F 60%, #52B788 100%)",
    "gym-002": "linear-gradient(135deg, #0a1a0a 0%, #1a3a2a 60%, #2D6A4F 100%)",
    "gym-003": "linear-gradient(135deg, #2D6A4F 0%, #1a2e1a 60%, #52B788 100%)",
  };
  return gradients[id] || "linear-gradient(135deg, #1a1a1a 0%, #2D6A4F 100%)";
}
