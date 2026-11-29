import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/powerboard/Header";
import { Hero } from "@/components/powerboard/Hero";
import { Empathy } from "@/components/powerboard/Empathy";
import { Solution } from "@/components/powerboard/Solution";
import { Differentiation } from "@/components/powerboard/Differentiation";
import { Trust } from "@/components/powerboard/Trust";
import { Purchase } from "@/components/powerboard/Purchase";
import { Wordmark } from "@/components/powerboard/shared";

const TITLE = "POWERBOARD | 에너지가 보이면, 절약이 시작됩니다! | 에너인프라";
const DESC =
  "분전반 커버 일체형 에너지 모니터링 POWERBOARD. 전력 사용량과 전기요금 정보를 확인하고 일상 속 에너지 절약을 시작하세요.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});


function Index() {
  return (
    <div className="bg-background text-ink">
      <Header />
      <main className="max-md:pb-[calc(4rem+env(safe-area-inset-bottom))]">
        <Hero />
        <Empathy />
        <Solution />
        <Differentiation />
        <Purchase />
        <Trust />
      </main>
      <footer className="border-t border-brand-border bg-background max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:pb-[env(safe-area-inset-bottom)] md:py-8">
        <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-3 px-5 md:h-auto md:px-12">
          <div className="text-left">
            <Wordmark className="block text-sm leading-tight text-navy md:text-base" />
            <p className="mt-1 text-[0.625rem] leading-tight text-ink sm:text-xs md:text-sm">주식회사 에너인프라 · SEE IT. SAVE IT.</p>
          </div>
          <img
            src="/enerinfra-logo.svg"
            alt="ENERINFRA 로고"
            width={2048}
            height={416}
            className="h-auto w-20 shrink-0 md:w-28"
          />
        </div>
      </footer>
    </div>
  );
}
