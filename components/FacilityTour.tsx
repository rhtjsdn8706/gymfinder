"use client";

import { useEffect, useRef } from "react";
import { GymImage, GymHighlight } from "@/lib/types";

interface FacilityTourProps {
  images: GymImage[];
  highlights: GymHighlight[];
  gymName: string;
}

export default function FacilityTour({
  images,
  highlights,
  gymName,
}: FacilityTourProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Build slides: hero image (index 0) + each highlight mapped to its image
  const slides = [
    { image: images[0], highlight: null as GymHighlight | null },
    ...highlights.map((h) => ({
      image: images[h.imageIndex] || images[0],
      highlight: h,
    })),
  ];

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;

    async function initGSAP() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const isMobile = window.innerWidth < 768;

      ctx = gsap.context(() => {
        const totalSlides = slides.length;
        if (totalSlides <= 1) return;

        // Set initial states — force3D for GPU compositing
        imageRefs.current.forEach((img, i) => {
          if (i > 0) gsap.set(img, { opacity: 0, force3D: true });
          else gsap.set(img, { force3D: true });
        });
        overlayRefs.current.forEach((overlay) => {
          gsap.set(overlay, { opacity: 0, y: 40, force3D: true });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: `+=${totalSlides * (isMobile ? 80 : 100)}%`,
            scrub: isMobile ? 0.3 : 0.5,
            pin: true,
            ...(isMobile
              ? {}
              : {
                  snap: {
                    snapTo: 1 / (totalSlides - 1),
                    duration: { min: 0.2, max: 0.6 },
                    ease: "power2.inOut",
                  },
                }),
            anticipatePin: 1,
          },
        });

        for (let i = 0; i < totalSlides - 1; i++) {
          const segStart = i / (totalSlides - 1);

          // Fade out current overlay
          if (overlayRefs.current[i]) {
            tl.to(
              overlayRefs.current[i],
              { opacity: 0, y: -20, duration: 0.3, ease: "power2.in", force3D: true },
              segStart
            );
          }

          // Crossfade images — opacity only = GPU composited
          tl.to(
            imageRefs.current[i],
            { opacity: 0, duration: 0.5, ease: "power2.inOut" },
            segStart + 0.1
          );
          tl.to(
            imageRefs.current[i + 1],
            { opacity: 1, duration: 0.5, ease: "power2.inOut" },
            segStart + 0.1
          );

          // Fade in next overlay
          if (overlayRefs.current[i + 1]) {
            tl.to(
              overlayRefs.current[i + 1],
              { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", force3D: true },
              segStart + 0.4
            );
          }
        }
      }, containerRef);
    }

    initGSAP();

    return () => {
      ctx?.revert();
    };
  }, [slides.length]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-charcoal">
      {/* Stacked images */}
      {slides.map((slide, i) => (
        <div
          key={i}
          ref={(el) => { imageRefs.current[i] = el; }}
          className="absolute inset-0 will-change-[opacity]"
        >
          {/* Placeholder gradient since we don't have real images */}
          <div
            className="h-full w-full"
            style={{
              background: `linear-gradient(${135 + i * 45}deg,
                ${i === 0 ? "#1a1a1a 0%, #2D6A4F 100%" : ""}
                ${i === 1 ? "#1a1a1a 0%, #1a3a2a 50%, #52B788 100%" : ""}
                ${i === 2 ? "#0a0a0a 0%, #2D6A4F 60%, #1a1a1a 100%" : ""}
              )`,
            }}
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-black/30" />
        </div>
      ))}

      {/* Slide counter */}
      <div className="absolute right-6 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2 md:right-10">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full transition-all ${
              i === 0 ? "bg-white scale-125" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Content overlays */}
      {slides.map((slide, i) => (
        <div
          key={`overlay-${i}`}
          ref={(el) => { overlayRefs.current[i] = el; }}
          className="absolute inset-0 z-10 flex items-end pb-16 will-change-[opacity,transform] md:items-center md:pb-0"
        >
          <div className="w-full px-6 md:px-16 lg:px-24">
            {i === 0 ? (
              /* Hero slide */
              <div className="max-w-2xl">
                <p className="mb-3 text-sm font-medium uppercase tracking-widest text-sage md:text-base">
                  시설 투어
                </p>
                <h2 className="mb-4 text-3xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                  {gymName}
                </h2>
                <p className="text-base text-white/70 md:text-lg">
                  스크롤하여 시설을 둘러보세요
                </p>
                {/* Scroll indicator */}
                <div className="mt-8 flex items-center gap-2 text-white/50">
                  <div className="h-10 w-[1px] animate-pulse bg-white/50" />
                  <span className="text-xs">SCROLL</span>
                </div>
              </div>
            ) : slide.highlight ? (
              /* Highlight slide */
              <div className="max-w-xl">
                <div className="mb-4 inline-block rounded-full bg-forest/80 px-4 py-1.5 backdrop-blur-sm">
                  <span className="text-xs font-semibold uppercase tracking-wider text-sage">
                    {String(i).padStart(2, "0")} / {String(slides.length - 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mb-3 text-2xl font-bold text-white md:text-4xl lg:text-5xl">
                  {slide.highlight.title}
                </h3>
                <p className="text-base leading-relaxed text-white/80 md:text-lg">
                  {slide.highlight.desc}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </section>
  );
}
