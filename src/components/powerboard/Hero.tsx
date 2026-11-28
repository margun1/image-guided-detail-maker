import productFront from "@/assets/product-front.jpg.asset.json";
import { CtaButtons, Eyebrow, Pad, Photo, PRICE_LINE, PRODUCT } from "./shared";

export function Hero() {
  return (
    <section id="hero">
      <div className="bg-tone-b pt-12 md:pt-[120px]">
        <Pad className="relative z-10 text-center">
          <Eyebrow>{PRODUCT}</Eyebrow>
          <h1 className="mt-3 font-serif text-[30px] font-bold leading-[1.3] text-acc md:mt-4 md:text-[56px]">
            에너지가 보이면,
            <br />
            절약이 시작됩니다.
          </h1>
          {/* 선정 원문(설치·월말 예상 기능 확인 후 공개): POWERBOARD는 지금 쓰는 전력과 이번달 예상요금을 분전반 위에 항상 켜둡니다. 공사없이. 앱없이. */}
          <p className="mx-auto mt-[14px] max-w-[34em] text-[17px] font-medium leading-[1.55] text-acc md:mt-6 md:text-[24px]">
            POWERBOARD는 지금 쓰는 전력과 전기요금 정보를 분전반 위에서 확인할 수 있도록 설계했습니다.
          </p>
        </Pad>
        <Photo
          src={productFront.url}
          alt="POWERBOARD 흰색 분전반 커버 일체형 제품 정면"
          caption="화면 수치는 예시입니다."
          fade={12}
          fadeColor="var(--pb-tone-b)"
          eager
          className="mt-6 md:mt-10"
        />
        <p className="px-6 pb-5 pt-2 text-center text-[24px] font-extrabold leading-[1.2] text-acc md:pb-8 md:pt-3 md:text-[38px]">
          {PRICE_LINE}
        </p>
      </div>
      <div className="bg-tone-d py-7 text-center md:py-12">
        <Pad>
          <p className="text-base text-ink-2 md:text-[20px]">앱 없이도 기본 기능을 바로.</p>
          <div className="mt-3 md:mt-4" id="hero-cta">
            <CtaButtons />
          </div>
        </Pad>
      </div>
    </section>
  );
}
