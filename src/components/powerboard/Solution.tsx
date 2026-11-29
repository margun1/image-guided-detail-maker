import { ArrowRight, Check } from "lucide-react";
import family from "@/assets/family-energy.png.asset.json";
import senior from "@/assets/senior-aircon-heating.png.asset.json";
import entry1 from "@/assets/entryway-01.webp.asset.json";
import beforeAfter from "@/assets/before-after-corrected.png.asset.json";
import { Container, FeatureChecklist, Figure } from "./shared";

const BENEFITS = [
  {
    no: "혜택 01 · 전기요금 관리",
    title: "고지서보다 먼저 보는 우리집 전기요금",
    body: [],
    features: ["실시간 전력 사용량", "전기요금 정보", "누진구간 확인"],
    img: family.url,
    alt: "가족이 함께 분전반 위 POWERBOARD 화면을 보는 모습",
  },
  {
    no: "혜택 02 · 에너지 복지",
    title: (
      <>
        필요한 에너지는 쓰고,
        <br />
        사용량은 <span className="text-brand-red">똑똑</span>하게 관리하세요!
      </>
    ),
    body: ["어르신들의 시원한 여름과 따뜻한 겨울을 위한 에너지 관리."],
    features: ["에너지 바우처"],
    img: senior.url,
    alt: "냉난방을 사용하는 실내에서 에너지 사용량을 관리하는 모습",
    imgClass: "scale-[1.6]",
  },
  {
    no: "혜택 03 · 사용 편의성",
    title: <>매일 지나치는 분전반이 <span className="text-brand-red">에너지 관리 장치</span>로.</>,
    body: [],
    features: ["분전반 커버 일체형", "상시 모니터링", "앱과 인터넷 없이도 기본 기능 사용"],
    img: entry1.url,
    alt: "따뜻한 현관 벽에 설치된 POWERBOARD 에너지 모니터",
  },
];

export function Solution() {
  return (
    <section id="solution" className="bg-background py-16 md:py-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug text-navy md:text-[40px]">
          분전반 커버를 <span className="text-brand-red">바꾸면</span>,
          <br />
          전기가 보입니다.
        </h2>
        <div className="mt-14 space-y-16 md:space-y-24">
          {BENEFITS.map((b, i) => (
            <article key={b.no} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <Figure src={b.img} alt={b.alt} className="overflow-hidden rounded-2xl" imgClassName={`aspect-square ${"imgClass" in b ? b.imgClass : ""}`} />
              </div>
              <div>
                <p className="flex items-center gap-2 text-[28px] font-extrabold leading-snug text-navy md:text-[32px]">
                  <Check className="size-6 shrink-0 text-brand-red" aria-hidden="true" />
                  {b.no}
                </p>
                <h3 className={`mt-2 font-extrabold leading-snug text-navy md:text-[28px] ${i === 0 ? "max-md:-mx-2 max-md:whitespace-nowrap max-md:text-[clamp(0.9375rem,4.8vw,1.5rem)]" : "text-2xl"}`}>{b.title}</h3>
                {b.body.map((t) => (
                  <p key={t} className="mt-3 text-ink max-md:whitespace-nowrap max-md:-mx-2 max-md:text-[clamp(0.6875rem,3.35vw,1.0625rem)] md:text-xl">{t}</p>
                ))}
                <div className="mt-5">
                  <FeatureChecklist items={b.features} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] items-center gap-2 sm:gap-6 md:mt-24">
          <figure>
            <figcaption className="mb-2 text-center text-sm font-bold text-navy">변경 전</figcaption>
            <div className="overflow-hidden rounded-xl">
              <img
                src={beforeAfter.url}
                alt="기존 분전반 커버"
                loading="lazy"
                className="block h-auto w-[200%] max-w-none"
              />
            </div>
          </figure>
          <ArrowRight className="size-6 text-brand-red sm:size-10" aria-hidden="true" />
          <figure>
            <figcaption className="mb-2 text-center text-sm font-bold text-navy">변경 후</figcaption>
            <div className="overflow-hidden rounded-xl">
              <img
                src={beforeAfter.url}
                alt="POWERBOARD로 교체한 분전반 커버"
                loading="lazy"
                className="block h-auto w-[200%] max-w-none -translate-x-1/2"
              />
            </div>
          </figure>
        </div>
      </Container>
    </section>
  );
}
