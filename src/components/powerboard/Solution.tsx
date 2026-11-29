import { ArrowRight } from "lucide-react";
import family from "@/assets/family-energy.png.asset.json";
import entry1 from "@/assets/entryway-01.webp.asset.json";
import { Container, FeatureChecklist, Figure } from "./shared";

const BENEFITS = [
  {
    no: "혜택 01 · 전기요금 관리",
    title: <>고지서보다 <span className="text-[1.2em] font-black text-brand-red">먼저 보는</span> 우리집 전기요금</>,
    body: [],
    features: ["실시간 전력 사용량", "전기요금 정보", "누진구간 확인"],
    img: family.url,
    alt: "가족이 함께 분전반 위 POWERBOARD 화면을 보는 모습",
  },
  {
    no: "혜택 02 · 에너지 복지",
    title: (
      <>
        필요한 에너지는 쓰고,{" "}
        <br className="md:hidden" />
        사용량은 <span className="text-[1.2em] font-black text-brand-red">똑똑</span>하게 관리하세요!
      </>
    ),
    body: ["에너지바우처 사용량과 잔여량을 한 눈에 확인!!"],
    features: ["에너지 바우처"],
    visual: (
      <figure className="grid grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] items-center gap-2 sm:gap-3">
        <img
          src="/powerboard-voucher.webp"
          alt="스마트폰의 에너지바우처 잔액과 사용 내역 화면"
          width={960}
          height={960}
          loading="lazy"
          className="h-auto w-full rounded-xl"
        />
        <ArrowRight className="size-6 text-brand-red" aria-hidden="true" />
        <img
          src="/powerboard-hero.webp"
          alt="POWERBOARD 분전반 커버 일체형 디스플레이 제품 정면"
          width={1360}
          height={1156}
          loading="lazy"
          className="h-auto w-full rounded-xl"
        />
      </figure>
    ),
  },
  {
    no: "혜택 03 · 사용 편의성",
    title: <>매일 지나치는 분전반이<br /><span className="text-brand-red">에너지관리장치</span>로</>,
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
          분전반 커버를 <span className="text-enerinfra-orange">바꾸면</span>,
          <br />
          전기가 보입니다.
        </h2>
        <div className="mt-14 space-y-16 md:space-y-24">
          {BENEFITS.map((b, i) => (
            <article key={b.no} className={`grid items-center gap-8 md:gap-12 ${i === 0 ? "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : i === 1 ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "md:grid-cols-2"}`}>
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                {"visual" in b ? b.visual : (
                  <Figure src={b.img} alt={b.alt} className="overflow-hidden rounded-2xl" imgClassName="aspect-square" />
                )}
              </div>
              <div className="@container min-w-0 pl-8">
                <p className="relative text-[28px] font-extrabold leading-snug text-navy md:text-[32px]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute -left-8 top-[0.18em] size-6 fill-brand-red">
                    <path d="M1.6 12.3c1.2-1.1 2.8-.8 3.8.3l3.4 3.8C12.3 10.7 16.7 5.1 22.9 2.7c.7-.3 1 .4.4.8-5.6 4.1-9.5 10.6-13 17.4-.6 1.1-1.9 1.2-2.7.2l-6-6.6c-.7-.8-.7-1.6 0-2.2Z" />
                  </svg>
                  {b.no}
                </p>
                <h3 className={`mt-2 font-extrabold leading-[1.6] text-navy ${i === 0 ? "max-md:whitespace-nowrap max-md:text-[min(1.5rem,5.35cqw)] md:text-[28px]" : i === 1 ? "text-[min(1.5rem,6.8cqw)] md:whitespace-nowrap md:text-[min(1.75rem,4cqw)]" : "whitespace-nowrap text-[min(1.5rem,7.5cqw)] md:text-[28px]"}`}>{b.title}</h3>
                {b.body.map((t) => (
                  <p key={t} className="mt-3 text-ink max-md:whitespace-nowrap max-md:text-[min(1.0625rem,4cqw)] md:text-xl">{t}</p>
                ))}
                <div className={`mt-5 ${i === 0 ? "-ml-8" : "max-md:-ml-8"}`}>
                  <FeatureChecklist items={b.features} stackOnMobile singleRowOnDesktop={i === 0} leftStackOnDesktop={i === 2} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] items-start gap-2 sm:gap-6 md:mt-24">
          <figure className="row-span-2 grid grid-rows-subgrid">
            <figcaption className="mx-auto w-fit rounded-full bg-brand-border px-4 py-1 text-center text-2xl font-bold leading-[1.6] text-navy md:text-[28px]">변경전</figcaption>
            <div className="self-center overflow-hidden rounded-xl">
              <img
                src="/powerboard-before.webp"
                alt="기존 분전반 커버"
                loading="lazy"
                width={900}
                height={600}
                className="block h-auto w-full"
              />
            </div>
          </figure>
          <ArrowRight className="col-start-2 row-start-2 size-6 self-center text-brand-red sm:size-10" aria-hidden="true" />
          <figure className="row-span-2 grid grid-rows-subgrid">
            <figcaption className="mx-auto w-fit rounded-full bg-enerinfra-orange px-4 py-1 text-center text-2xl font-bold leading-[1.6] text-navy md:text-[28px]">변경후</figcaption>
            <div className="relative aspect-[594/450] overflow-hidden rounded-xl">
              <img
                src="/powerboard-hero.webp"
                alt="POWERBOARD로 교체한 분전반 커버"
                width={1360}
                height={1156}
                loading="lazy"
                className="absolute -left-[5.3%] -top-[14.5%] h-auto w-[113.2%] max-w-none"
              />
            </div>
          </figure>
        </div>
      </Container>
    </section>
  );
}
