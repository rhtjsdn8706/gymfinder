"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Gym } from "@/lib/types";

interface PopularGymsProps {
  gyms: Gym[];
}

export default function PopularGyms({ gyms }: PopularGymsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;

    async function initGSAP() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            opacity: 0,
            y: 50,
            duration: 0.7,
            delay: i * 0.15,
            ease: "power2.out",
            force3D: true,
          });
        });
      }, sectionRef);
    }

    initGSAP();
    return () => { ctx?.revert(); };
  }, []);

  if (gyms.length < 3) return null;

  return (
    <section ref={sectionRef} className="bg-cream px-6 py-24 md:px-16 md:py-32 lg:px-24">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-forest">
              Popular
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-charcoal md:text-4xl">
              인기 헬스장
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden items-center gap-1 text-sm font-medium text-forest transition-colors hover:text-sage sm:flex"
          >
            전체 보기
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Asymmetric grid — 1 large + 2 small (newsource magazine style) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {/* Large card — spans 2 rows on desktop */}
          <Link
            href={`/gym/${gyms[0].id}`}
            ref={(el) => { cardRefs.current[0] = el; }}
            className="group relative overflow-hidden rounded-2xl bg-white md:col-span-1 lg:col-span-2 lg:row-span-2"
          >
            <div className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <div
                className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #1a2e1a 0%, #2D6A4F 60%, #52B788 100%)",
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="mb-3 flex flex-wrap gap-2">
                {gyms[0].tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mb-1 text-2xl font-bold text-white md:text-3xl">
                {gyms[0].name}
              </h3>
              <p className="mb-2 text-sm text-white/70">{gyms[0].address}</p>
              <div className="flex items-center gap-4 text-sm text-white/80">
                <span className="font-display font-semibold">{gyms[0].priceRange}</span>
                <span className="text-white/40">|</span>
                <span>{gyms[0].hours}</span>
              </div>
            </div>
          </Link>

          {/* Small cards */}
          {gyms.slice(1, 3).map((gym, i) => (
            <Link
              key={gym.id}
              href={`/gym/${gym.id}`}
              ref={(el) => { cardRefs.current[i + 1] = el; }}
              className="group overflow-hidden rounded-2xl border border-card-border bg-white transition-shadow hover:shadow-lg"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <div
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                  style={{
                    background:
                      i === 0
                        ? "linear-gradient(135deg, #0a1a0a 0%, #1a3a2a 60%, #2D6A4F 100%)"
                        : "linear-gradient(135deg, #2D6A4F 0%, #1a2e1a 60%, #52B788 100%)",
                  }}
                />
              </div>
              <div className="p-5 md:p-6">
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {gym.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-medium text-forest">
                      {tag}
                    </span>
                  ))}
                  {gym.is24h && (
                    <span className="rounded-full bg-sage/20 px-2.5 py-0.5 text-xs font-semibold text-forest">
                      24시
                    </span>
                  )}
                </div>
                <h3 className="mb-1 text-lg font-bold text-charcoal group-hover:text-forest">
                  {gym.name}
                </h3>
                <p className="mb-3 text-sm text-warm-gray">{gym.address}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-charcoal">{gym.priceRange}</span>
                  <span className="text-xs text-warm-gray">{gym.area}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/search"
            className="inline-flex items-center gap-1 text-sm font-medium text-forest"
          >
            전체 헬스장 보기
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
