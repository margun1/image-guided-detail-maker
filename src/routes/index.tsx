import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/powerboard/Hero";
import { Empathy } from "@/components/powerboard/Empathy";
import { Solution } from "@/components/powerboard/Solution";
import { Differentiation } from "@/components/powerboard/Differentiation";
import { Trust } from "@/components/powerboard/Trust";
import { Purchase } from "@/components/powerboard/Purchase";
import { Faq } from "@/components/powerboard/Faq";
import { Brand } from "@/components/powerboard/Brand";
import { StickyBar } from "@/components/powerboard/StickyBar";

const TITLE = "POWERBOARD | 에너지가 보이면, 절약이 시작됩니다. | 에너인프라";
const DESC =
  "분전반 커버 일체형 에너지 모니터링 POWERBOARD. 전력 사용량과 전기요금 정보를 확인하고 일상 속 에너지 절약을 시작하세요.";

export const Route = createFileRoute("/")({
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
    <div className="min-h-screen bg-outside">
      <main className="mx-auto w-full max-w-[860px] bg-tone-d pb-[88px] text-ink-2">
        <Hero />
        <Empathy />
        <Solution />
        <Differentiation />
        <Trust />
        <Purchase />
        <Faq />
        <Brand />
      </main>
      <StickyBar />
    </div>
  );
}
