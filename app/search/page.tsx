import { Suspense } from "react";
import { getAllGyms } from "@/lib/gyms";
import type { Metadata } from "next";
import SearchContent from "./SearchContent";

export const metadata: Metadata = {
  title: "헬스장 검색 | 짐파인더",
  description: "고양시 일산동구, 일산서구, 덕양구 헬스장을 검색하고 비교하세요.",
};

export default function SearchPage({
  searchParams,
}: {
  searchParams: { area?: string; is24h?: string; pt?: string };
}) {
  const gyms = getAllGyms();

  return (
    <Suspense>
      <SearchContent
        gyms={gyms}
        initialArea={searchParams.area || ""}
        initialIs24h={searchParams.is24h === "true"}
        initialHasPT={searchParams.pt === "true"}
      />
    </Suspense>
  );
}
