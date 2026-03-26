"use client";

import { useEffect, useRef } from "react";
import { Gym } from "@/lib/types";

interface InfoCardsProps {
  gym: Gym;
}

export default function InfoCards({ gym }: InfoCardsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;

    async function initGSAP() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        cardRefs.current.forEach((card) => {
          if (!card) return;
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            opacity: 0,
            y: 60,
            duration: 0.7,
            ease: "power2.out",
            force3D: true,
          });
        });
      }, sectionRef);
    }

    initGSAP();
    return () => { ctx?.revert(); };
  }, []);

  const cards = [
    {
      icon: "💰",
      label: "이용 요금",
      value: gym.priceRange,
      sub: gym.is24h ? "24시간 자유이용" : "운영시간 내 자유이용",
    },
    {
      icon: "🕐",
      label: "운영 시간",
      value: gym.hours,
      sub: gym.is24h ? "연중무휴 24시간" : "매일 운영",
    },
    {
      icon: "📍",
      label: "위치",
      value: gym.address,
      sub: gym.area,
      isLocation: true,
    },
    {
      icon: "📞",
      label: "전화 문의",
      value: gym.phone,
      sub: "터치하여 전화걸기",
      isPhone: true,
    },
  ];

  return (
    <section ref={sectionRef} className="bg-ivory px-6 py-20 md:px-16 lg:px-24">
      <div className="mx-auto max-w-5xl">
        {/* Section title */}
        <div className="mb-12 md:mb-16">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-forest">
            상세 정보
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-charcoal md:text-4xl">
            한눈에 보는
            <br />
            핵심 정보
          </h2>
        </div>

        {/* Info cards grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="group rounded-2xl border border-card-border bg-white p-6 transition-shadow hover:shadow-lg md:p-8"
            >
              <div className="mb-4 text-3xl">{card.icon}</div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-warm-gray">
                {card.label}
              </p>
              {card.isPhone ? (
                <a
                  href={`tel:${card.value}`}
                  className="block text-xl font-bold text-charcoal transition-colors hover:text-forest md:text-2xl"
                >
                  <span className="font-display">{card.value}</span>
                </a>
              ) : card.isLocation ? (
                <p className="text-lg font-bold text-charcoal md:text-xl">
                  {card.value}
                </p>
              ) : (
                <p className="font-display text-xl font-bold text-charcoal md:text-2xl">
                  {card.value}
                </p>
              )}
              <p className="mt-2 text-sm text-warm-gray">{card.sub}</p>

              {card.isLocation && (
                <a
                  href={`https://map.naver.com/v5/search/${encodeURIComponent(gym.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-forest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-forest/90"
                >
                  지도에서 보기
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Equipment section */}
        <div
          ref={(el) => { cardRefs.current[cards.length] = el; }}
          className="mt-6 rounded-2xl border border-card-border bg-white p-6 md:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="text-3xl">🏋️</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
                보유 기구
              </p>
              <p className="text-lg font-bold text-charcoal">
                {gym.equipment.length}종 보유
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {gym.equipment.map((item, i) => (
              <span
                key={i}
                className="rounded-full border border-card-border bg-cream/50 px-4 py-1.5 text-sm text-charcoal"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div
          ref={(el) => { cardRefs.current[cards.length + 1] = el; }}
          className="mt-6 rounded-2xl border border-card-border bg-white p-6 md:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="text-3xl">✨</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-warm-gray">
                특징
              </p>
              <p className="text-lg font-bold text-charcoal">
                이 헬스장의 키워드
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {gym.tags.map((tag, i) => (
              <span
                key={i}
                className="rounded-full bg-forest/10 px-4 py-1.5 text-sm font-medium text-forest"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
