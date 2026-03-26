"use client";

import { useEffect, useRef } from "react";

const sections = [
  {
    tag: "STEP 01",
    title: "비교하세요",
    desc: "가격, 시설, 운영시간을 한 페이지에서 비교. 블로그 10개를 돌아다닐 필요 없습니다.",
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    tag: "STEP 02",
    title: "둘러보세요",
    desc: "시설 내부를 스크롤 한 번으로 투어. 기구 목록, 공간 배치까지 미리 확인하세요.",
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    tag: "STEP 03",
    title: "결정하세요",
    desc: "마음에 드는 헬스장을 찾았다면, 바로 전화 문의 또는 네이버에서 상세 정보를 확인하세요.",
    icon: (
      <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function ServiceIntro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;

    async function initGSAP() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          const fromLeft = i % 2 === 0;
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
            opacity: 0,
            x: fromLeft ? -60 : 60,
            duration: 0.8,
            ease: "power2.out",
            force3D: true,
          });
        });
      }, sectionRef);
    }

    initGSAP();
    return () => { ctx?.revert(); };
  }, []);

  return (
    <section ref={sectionRef} className="bg-ivory px-6 py-24 md:px-16 md:py-32 lg:px-24">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="mb-16 text-center md:mb-24">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-forest">
            How it works
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-charcoal md:text-5xl">
            3단계로 찾는
            <br />
            나만의 헬스장
          </h2>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-12 md:gap-20">
          {sections.map((section, i) => (
            <div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`flex flex-col items-center gap-8 md:flex-row ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Visual */}
              <div className="flex w-full items-center justify-center md:w-1/2">
                <div
                  className="flex h-48 w-full max-w-sm items-center justify-center rounded-3xl md:h-64"
                  style={{
                    background:
                      i === 0
                        ? "linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)"
                        : i === 1
                          ? "linear-gradient(135deg, #1a3a2a 0%, #2D6A4F 100%)"
                          : "linear-gradient(135deg, #52B788 0%, #2D6A4F 100%)",
                  }}
                >
                  <div className="text-white/90">{section.icon}</div>
                </div>
              </div>

              {/* Text */}
              <div className="w-full text-center md:w-1/2 md:text-left">
                <span className="mb-3 inline-block font-display text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                  {section.tag}
                </span>
                <h3 className="mb-4 text-2xl font-bold text-charcoal md:text-4xl">
                  {section.title}
                </h3>
                <p className="text-base leading-relaxed text-warm-gray md:text-lg">
                  {section.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
