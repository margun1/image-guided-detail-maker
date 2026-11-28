import productFront from "@/assets/product-front.jpg.asset.json";
import { Container, CtaButton } from "./shared";

export function Hero() {
  return (
    <section id="hero" className="bg-background py-16 md:py-24">
      <Container className="text-center">
        <p className="text-sm font-bold tracking-[0.3em] text-orange-deep">SEE IT. SAVE IT.</p>
        <p className="mt-3 text-2xl font-black text-navy md:text-3xl">POWERBOARD</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-[32px] font-extrabold leading-tight text-navy md:text-[52px]">
          에너지가 보이면,
          <br />
          절약이 시작됩니다.
        </h1>
        <figure className="mx-auto mt-10 max-w-2xl">
          <img
            src={productFront.url}
            alt="POWERBOARD 흰색 분전반 커버 일체형 제품 정면"
            width={1920}
            height={1633}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full rounded-2xl object-contain"
          />
          <figcaption className="mt-2 text-xs text-muted-foreground">화면 수치는 예시입니다.</figcaption>
        </figure>
        {/* 선정 원문(설치·월말 예상 기능 확인 후 공개): POWERBOARD는 지금 쓰는 전력과 이번달 예상요금을 분전반 위에 항상 켜둡니다. 공사없이. 앱없이. */}
        <p className="mx-auto mt-8 max-w-2xl text-base text-ink md:text-lg">
          POWERBOARD는 지금 쓰는 전력과 전기요금 정보를 분전반 위에서 확인할 수 있도록 설계했습니다.
        </p>
        <p className="mt-2 text-lg font-bold text-navy">앱 없이도 기본 기능을 바로.</p>
        <div className="mt-8">
          <CtaButton>우리집 전기요금 다이어트 Let's Go !!</CtaButton>
        </div>
      </Container>
    </section>
  );
}
