import { useLanguage } from "./language";
import { CircleArrowRight, House, Building2, Landmark, School } from "lucide-react";
import business from "@/assets/business-energy.png.asset.json";
import family from "@/assets/family-energy.png.asset.json";
import senior from "@/assets/senior-warm-room.png.asset.json";
import school from "@/assets/school-lesson.png.asset.json";
import { CONTACT_URL, Container, CtaButton } from "./shared";

const SEGMENTS = [
  { Icon: House, who: "일반 가정 (B2C)", copy: "우리 가족의 전기요금 관리와 에너지 절약.", img: family.url, alt: "가족이 함께 에너지 화면을 보는 모습" },
  { Icon: Building2, who: "기업 (B2B)", copy: "효율적인 에너지 관리의 시작.", img: business.url, alt: "사업장에서 함께 스마트 에너지 모니터링 화면을 보며 협업하는 모습" },
  { Icon: Landmark, who: "지자체·공공기관 (B2G)", copy: "에너지 복지에서 탄소중립까지.", img: senior.url, alt: "따뜻한 거실의 어르신과 에너지 화면" },
  // school-orange-concept.png 미제공: 교실 이미지로 대체
  { Icon: School, who: "학교 (교육기관)", copy: "선생님과 아이들이 함께 실천하는 에너지 절약.", img: school.url, alt: "교실에서 에너지 절약을 배우는 모습" },
];

export function Purchase() {
  const { language, t } = useLanguage();
  return (
    <section id="purchase" className="bg-background pt-16 md:pt-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug text-navy md:text-[40px]">
          {t("우리 가족을 위한")}
          <br />
          <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,5.5vw,1.75rem)]">
            {t("스마트한")}{" "}
            <span className="text-[1.2em] font-black text-brand-red">{t("에너지 관리")}</span>{t("의 시작.")}
          </span>
        </h2>

        <div className="mt-16">
          <div className="flex items-center justify-between gap-3">
            <p className="min-w-0 text-lg font-bold leading-snug text-navy md:text-xl">
              {language === "ko" && (
                <span className="inline-grid grid-cols-[auto_auto] gap-x-1 whitespace-nowrap md:hidden">
                  <span>04 ·</span>
                  <span>고객별</span>
                  <span className="col-start-2 row-start-2">문의안내</span>
                </span>
              )}
              <span className={language === "ko" ? "hidden md:inline" : undefined}>
                {t("04 · 고객별 문의 안내")}
              </span>
            </p>
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 max-w-[52%] shrink-0 items-center justify-center gap-2 rounded-full bg-enerinfra-orange py-2 pr-4 pl-3 text-center text-xs font-extrabold leading-snug text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue motion-safe:animate-recruitment-blink hover:animate-none sm:px-4 sm:text-sm"
            >
              {language === "ko" && (
                <span className="whitespace-nowrap md:hidden">
                  시범설치가구
                  <br />
                  상시모집 중
                </span>
              )}
              <span className={language === "ko" ? "hidden md:inline" : undefined}>
                {t("시범설치가구 상시모집 중")}
              </span>
              <CircleArrowRight className="size-5 shrink-0 motion-safe:animate-cta-arrow" aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {SEGMENTS.map((s) => (
              <li key={s.who} className="grid aspect-square min-w-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-2xl bg-brand-neutral md:grid-rows-[minmax(0,1fr)_auto]">
                <div className="flex items-start gap-3 p-5">
                  <s.Icon className="mt-1 size-6 shrink-0 text-orange-deep" aria-hidden />
                  <div className="min-w-0">
                    <p className="font-bold text-navy">{t(s.who)}</p>
                    <p className="text-ink">{t(s.copy)}</p>
                  </div>
                </div>
                {s.img ? (
                  <figure className="min-h-0 overflow-hidden md:-order-1">
                    <img src={s.img} alt={t(s.alt)} loading="lazy" className="block h-full w-full object-cover" />
                  </figure>
                ) : (
                  <div className="flex min-h-0 items-center justify-center bg-cream md:-order-1">
                    <s.Icon className="size-20 text-navy" aria-hidden />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="mt-20 bg-navy [--cta-focus:var(--color-orange)] py-16 text-center text-background md:py-24">
        <Container>
          <ul className="space-y-1 text-background/80 md:text-lg">
            <li><strong className="text-[1.25em] font-black text-white">POWERBOARD</strong>{t("의 제품 정보를 더 자세히 알아보세요.")}</li>
            <li><strong className="font-bold text-white">{t("제품 카탈로그")}</strong>{" "}{t("및")}{" "}<strong className="font-bold text-white">{t("제안서 문의")}</strong>.</li>
            <li><strong className="font-bold text-white">{t("기업·공공기관·학교")}</strong>{" "}{t("문의 상담.")}</li>
          </ul>
          <p className="mt-8 text-[30px] font-extrabold leading-tight md:text-[44px]">
            {t("에너지가")}{" "}<span className="text-enerinfra-orange">{t("보이면")}</span>,
            <br />
            <span className="text-orange">{t("절약")}</span><span className="text-white">{t("이 시작됩니다!")}</span>
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton href={CONTACT_URL}>
              <span className="text-center text-[1.0625rem] leading-[1.6] md:text-xl">
                {t("무료설치 상담 신청하기")}
              </span>
            </CtaButton>
            <CtaButton variant="outline">{t("에너인프라 공식 홈페이지 바로가기")}</CtaButton>
          </div>
        </Container>
      </div>
    </section>
  );
}
