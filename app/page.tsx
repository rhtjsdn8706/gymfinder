import { getAllGyms } from "@/lib/gyms";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServiceIntro from "@/components/ServiceIntro";
import PopularGyms from "@/components/PopularGyms";
import Link from "next/link";

export default function Home() {
  const gyms = getAllGyms();

  return (
    <main>
      <Navigation transparent />
      <Hero />
      <ServiceIntro />
      <PopularGyms gyms={gyms} />

      {/* Footer CTA */}
      <section className="bg-forest px-6 py-20 text-center md:py-28">
        <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
          이런 웹사이트가 필요하신가요?
        </h2>
        <p className="mb-8 text-base text-white/60 md:text-lg">
          비즈니스에 맞는 웹사이트를 제작해 드립니다
        </p>
        <Link
          href="/contact"
          className="inline-block rounded-xl bg-coral px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-coral/90"
        >
          문의하기
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="font-display text-sm font-bold text-white/40">GymFinder</span>
          <p className="text-xs text-white/30">
            &copy; 2025 짐파인더. 고양시 헬스장 비교 플랫폼.
          </p>
        </div>
      </footer>
    </main>
  );
}
