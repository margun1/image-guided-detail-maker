import { Check } from "lucide-react";
import { Container, CtaButton } from "./shared";

export function Hero() {
  return (
    <section id="hero" className="bg-background py-16 md:py-24">
      <Container className="text-center">
        <p className="text-sm font-bold tracking-[0.3em] text-navy">SEE IT. SAVE IT.</p>
        <p className="mt-3 text-2xl font-black text-navy md:text-3xl">POWERBOARD</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-[32px] font-extrabold leading-tight text-navy md:text-[52px]">
          에너지가 <span className="text-yellow-300">보이면</span>,
          <br />
          <span className="text-orange-deep">절약</span><span className="text-black">이 시작됩니다.</span>
        </h1>
        <figure className="mx-auto mt-10 max-w-2xl">
          <img
            src="/powerboard-hero.webp"
            alt="POWERBOARD 흰색 분전반 커버 일체형 제품 정면"
            width={1360}
            height={1156}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full rounded-2xl object-contain"
          />
        </figure>
        {/* 선정 원문(설치·월말 예상 기능 확인 후 공개): POWERBOARD는 지금 쓰는 전력과 이번달 예상요금을 분전반 위에 항상 켜둡니다. 공사없이. 앱없이. */}
        <p className="mx-auto mt-8 max-w-2xl text-center text-base text-ink max-md:-mx-2 md:text-lg">
          <span className="whitespace-nowrap text-[clamp(0.65625rem,3.35vw,1rem)] md:text-lg">
            <strong className="text-[1.25em] font-black">POWERBOARD</strong>는 지금 쓰는{" "}
            <span className="text-[1.15em] font-bold">전력</span>과{" "}
            <span className="text-[1.15em] font-bold">전기요금정보</span>를
          </span>
          <br />
          <span className="underline underline-offset-4">분전반 위에서 확인할 수 있도록 설계</span>했습니다.
        </p>
        <ul className="mx-auto mt-4 flex w-fit max-w-full flex-wrap justify-center gap-x-5 gap-y-3 rounded-lg bg-brand-neutral px-4 py-3 text-base font-bold text-navy md:text-lg">
          {["전기 공사 없이", "앱 없이", "항상 켜진 화면"].map((feature) => (
            <li key={feature} className="flex items-center gap-2 whitespace-nowrap">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-orange" aria-hidden="true">
                <Check className="size-3.5" />
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <CtaButton>
            <span className="text-center text-[1.0625rem] leading-[1.6] md:text-xl">
              우리집 전기요금 다이어트
              <br />
              Let's Go !!
            </span>
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
