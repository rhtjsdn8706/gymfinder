import Navigation from "@/components/Navigation";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-ivory">
      <Navigation />
      <div className="flex min-h-screen flex-col items-center justify-center px-6 pt-16">
        <h1 className="mb-4 text-4xl font-bold text-charcoal">문의하기</h1>
        <p className="mb-8 text-center text-warm-gray">
          이런 사이트를 당신 사업에도 만들어드립니다
        </p>
        <div className="flex gap-4">
          <Link
            href="/"
            className="rounded-lg border border-card-border px-6 py-3 text-sm font-medium text-charcoal transition-colors hover:bg-cream"
          >
            홈으로
          </Link>
          <Link
            href="/search"
            className="rounded-lg bg-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-forest/90"
          >
            헬스장 검색
          </Link>
        </div>
      </div>
    </main>
  );
}
