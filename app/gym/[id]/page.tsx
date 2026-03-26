import { notFound } from "next/navigation";
import { getGymById, getAllGymIds } from "@/lib/gyms";
import Navigation from "@/components/Navigation";
import FacilityTour from "@/components/FacilityTour";
import InfoCards from "@/components/InfoCards";
import GymDetailCTA from "@/components/GymDetailCTA";
import Link from "next/link";

export function generateStaticParams() {
  return getAllGymIds().map((id) => ({ id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const gym = getGymById(params.id);
  if (!gym) return { title: "헬스장을 찾을 수 없습니다" };
  return {
    title: `${gym.name} | 짐파인더`,
    description: `${gym.name} — ${gym.address}. ${gym.priceRange}, ${gym.hours} 운영. ${gym.tags.join(", ")}`,
  };
}

export default function GymDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const gym = getGymById(params.id);

  if (!gym) {
    notFound();
  }

  return (
    <main className="bg-ivory">
      <Navigation transparent />

      {/* Facility Tour — Full-screen pinned scroll section */}
      <FacilityTour
        images={gym.images}
        highlights={gym.highlights}
        gymName={gym.name}
      />

      {/* Info Cards */}
      <InfoCards gym={gym} />

      {/* CTA */}
      <GymDetailCTA gym={gym} />

      {/* Footer */}
      <footer className="bg-charcoal px-6 py-12 text-center">
        <Link href="/search" className="text-sm text-white/60 transition-colors hover:text-white">
          ← 다른 헬스장 둘러보기
        </Link>
      </footer>
    </main>
  );
}
