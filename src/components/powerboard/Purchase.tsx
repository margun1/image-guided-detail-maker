import { useLanguage } from "./language";
import { Headphones, House, Building2, Landmark, School } from "lucide-react";
import business from "@/assets/business-energy.png.asset.json";
import family from "@/assets/family-energy.png.asset.json";
import senior from "@/assets/senior-warm-room.png.asset.json";
import school from "@/assets/school-lesson.png.asset.json";
import { ProductComparison } from "./ProductComparison";
import { CONTACT_URL, Container, CtaButton, Figure } from "./shared";

const SPECS = [
  ["외형", "가로 17.5cm × 세로 14cm × 두께 2.6cm"],
  ["디스플레이", "4.3인치 TFT LCD / 480 × 272", "대각선 약 11cm의 컬러 화면"],
  ["프로세서", "ESP32-S3", "전력 데이터를 처리하고 화면을 제어하는 칩"],
  ["전류 센서", "집게형 CT SCT-013", "전선에 집게처럼 끼워 흐르는 전류를 측정하는 센서"],
  ["기판", "자체 설계 2층 기판 120 × 74 mm", "제품 내부의 전자부품과 회로를 연결하는 판"],
] as const;

const SEGMENTS = [
  { Icon: House, who: "일반 가정 (B2C)", copy: "우리 가족의 전기요금 관리와 에너지 절약.", img: family.url, alt: "가족이 함께 에너지 화면을 보는 모습" },
  { Icon: Building2, who: "기업 (B2B)", copy: "효율적인 에너지 관리의 시작.", img: business.url, alt: "사업장에서 함께 스마트 에너지 모니터링 화면을 보며 협업하는 모습" },
  { Icon: Landmark, who: "지자체·공공기관 (B2G)", copy: "에너지 복지에서 탄소중립까지.", img: senior.url, alt: "따뜻한 거실의 어르신과 에너지 화면" },
  // school-orange-concept.png 미제공: 교실 이미지로 대체
  { Icon: School, who: "학교 (교육기관)", copy: "선생님과 아이들이 함께 실천하는 에너지 절약.", img: school.url, alt: "교실에서 에너지 절약을 배우는 모습" },
];

export function Purchase() {
  const { t, language } = useLanguage();
  return (
    <section id="purchase" className="bg-background pt-16 md:pt-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug text-navy md:text-[40px]">
          {t("우리 가족을 위한")}
          <br />
          <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,6vw,1.75rem)]">{t("스마트한 에너지 관리의 시작.")}</span>
        </h2>

        <div className="mt-12 grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div className="@container min-w-0">
            <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("01 · 상품 정보")}</p>
            <h3 className="mt-2 text-[22px] font-extrabold leading-snug text-navy md:text-[26px]">
              {t("스마트폰 앱은 선택,")}
              <br />
              {t("기본기능은 제품에서 바로.")}
            </h3>
            <p className="mt-3 font-bold text-ink">{t("전력측정기 + 분전반 커버 일체형 디스플레이")}</p>
            <table className="mt-6 w-full table-fixed text-left text-base">
              <caption className="mb-2 bg-brand-neutral px-3 py-2 text-center text-lg font-bold text-navy md:text-xl">{t("개발 시제품 사양")}</caption>
              <tbody className="divide-y divide-brand-border border-y border-brand-border">
                {SPECS.map(([k, v, description]) => (
                  <tr key={k}>
                    <th scope="row" className="w-[6.0625rem] border-r border-brand-border py-3 pr-4 align-top font-semibold text-navy">
                      <span className="sr-only">{t(k)}</span>
                      <span aria-hidden="true" className={language === "ko" ? "flex w-[5em] justify-between" : "block"}>
                        {language === "ko" ? [...k.replaceAll(" ", "")].map((character, index) => (
                          <span key={index}>{character}</span>
                        )) : t(k)}
                      </span>
                    </th>
                    <td className="py-3 pl-4 font-bold text-ink md:pl-5 md:text-lg">
                      <span className={
                        k === "외형" && language === "ko"
                          ? "whitespace-nowrap text-[clamp(0.475rem,calc((100cqw-7.25rem)/20),1.125rem)]"
                          : k === "기판"
                            ? "max-md:whitespace-nowrap max-md:text-[clamp(0.625rem,3.45vw,1rem)]"
                            : undefined
                      }>{t(v)}</span>
                      {description && (
                        <span className="mt-1 block text-sm font-normal text-brand-slate">({t(description)})</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Figure src="/powerboard-hero.webp" alt={t("POWERBOARD 제품 정면")} contain className="text-ink md:-order-1 md:self-center" />
        </div>

        <div className="mt-16">
          <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("02 · 설치 안내")}</p>
          <h3 className="mt-2 text-[22px] font-extrabold text-navy md:text-[26px]">
            {t("분전반 커버를")}{" "}<span className="text-enerinfra-orange">{t("바꾸면")}</span>,{" "}
            <br className="md:hidden" />
            {t("전기가 보입니다.")}
          </h3>
          <p className="mt-3 text-ink">{t("설치 가능 여부 및 센서 설치 조건은 사전 상담을 통해 확인해 주세요.")}</p>
          <ProductComparison className="mt-6" />
        </div>

        <div className="mt-16">
          <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("03 · 구매 및 사후관리")}</p>
          <h3 className="mt-2 text-[22px] font-extrabold text-navy md:text-[26px]">{t("구매부터 설치, 사용까지 필요한 정보를 확인하세요.")}</h3>
          <div className="mt-6 rounded-2xl bg-brand-neutral p-5">
            <Headphones className="size-7 text-navy" aria-hidden />
            <p className="mt-3 font-bold text-navy">{t("품질보증·A/S")}</p>
            <p className="mt-1 text-sm text-ink">{t("품질보증 및 A/S 관련 사항은 문의 상담 시 확인해 주세요.")}</p>
          </div>
        </div>

        <div className="mt-16">
          <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("04 · 고객별 문의 안내")}</p>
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
