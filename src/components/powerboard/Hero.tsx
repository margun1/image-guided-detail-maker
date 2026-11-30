import { useLanguage } from "./language";
import { CONTACT_URL, Container, CtaButton, FeatureChecklist } from "./shared";

export function Hero() {
  const { t } = useLanguage();
  return (
    <section id="hero" className="bg-background py-16 md:py-24">
      <Container className="text-center">
        <p className="text-sm font-bold tracking-[0.3em] text-navy">SEE IT. SAVE IT.</p>
        <p className="mt-1 text-2xl font-black text-navy md:text-3xl">POWERBOARD</p>
        <h1 className="mx-auto mt-4 max-w-3xl text-[32px] font-extrabold leading-[1.6] text-navy md:text-[52px]">
          {t("에너지가")}{" "}<span className="text-enerinfra-orange">{t("보이면")}</span>,
          <br />
          <span className="text-orange-deep">{t("절약")}</span><span className="text-black">{t("이 시작됩니다!")}</span>
        </h1>
        <figure className="mx-auto mt-10 max-w-2xl">
          <img
            src="/powerboard-hero.webp"
            alt={t("POWERBOARD 흰색 분전반 커버 일체형 제품 정면")}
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
            <strong className="text-[1.25em] font-black">POWERBOARD</strong>{t("는 지금 쓰는")}{" "}
            <span className="text-[1.15em] font-bold">{t("전력")}</span>{t("과")}{" "}
            <span className="text-[1.15em] font-bold">{t("전기요금정보")}</span>{t("를")}
          </span>
          <br />
          <span className="underline underline-offset-4">{t("분전반 위에서 확인할 수 있도록 설계")}</span>{t("했습니다.")}
        </p>
        <div className="mt-4">
          <FeatureChecklist items={[t("전기 공사 없이"), t("앱 없이"), t("항상 켜진 화면")]} />
        </div>
        <div className="mt-8">
          <CtaButton href={CONTACT_URL}>
            <span className="text-center text-[1.0625rem] leading-[1.6] md:text-xl">
              {t("우리집 전기요금 다이어트")}
              <br />
              Let's Go !!
            </span>
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
