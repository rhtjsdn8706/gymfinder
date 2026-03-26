"use client";

import { useEffect, useRef } from "react";
import { Gym } from "@/lib/types";

interface GymDetailCTAProps {
  gym: Gym;
}

export default function GymDetailCTA({ gym }: GymDetailCTAProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;

    async function initGSAP() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.from(ref.current, {
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power2.out",
        });
      }, ref);
    }

    initGSAP();
    return () => { ctx?.revert(); };
  }, []);

  return (
    <section className="bg-cream px-6 py-20 md:px-16 lg:px-24">
      <div ref={ref} className="mx-auto max-w-3xl text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-charcoal md:text-4xl">
          {gym.name}이 마음에 드시나요?
        </h2>
        <p className="mb-8 text-warm-gray">
          직접 방문하시기 전에 전화로 상담받아보세요
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={`tel:${gym.phone}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-forest/90 sm:w-auto"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            전화 문의하기
          </a>
          <a
            href={gym.naverUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-forest px-8 py-4 text-lg font-semibold text-forest transition-colors hover:bg-forest/5 sm:w-auto"
          >
            네이버에서 보기
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
        {gym.isDemo && (
          <p className="mt-6 text-xs text-warm-gray/60">
            * 이 헬스장 정보는 데모 데이터입니다
          </p>
        )}
      </div>
    </section>
  );
}
