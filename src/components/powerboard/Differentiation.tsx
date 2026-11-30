import { useLanguage } from "./language";
import { Headphones, Layers } from "lucide-react";
import { ProductComparison } from "./ProductComparison";
import { Container, Figure } from "./shared";

const SPECS = [
  ["외형", "가로 17.5cm × 세로 14cm × 두께 2.6cm"],
  ["디스플레이", "4.3인치 TFT LCD / 480 × 272", "대각선 약 11cm의 컬러 화면"],
  ["프로세서", "ESP32-S3", "전력 데이터를 처리하고 화면을 제어하는 칩"],
  ["전류 센서", "집게형 CT SCT-013", "전선에 집게처럼 끼워 흐르는 전류를 측정하는 센서"],
  ["기판", "자체 설계 2층 기판 120 × 74 mm", "제품 내부의 전자부품과 회로를 연결하는 판"],
] as const;

export function Differentiation() {
  const { t, language } = useLanguage();
  return (
    <section id="difference" className="bg-background">
      <div className="bg-navy py-16 text-background md:py-24">
        <Container>
          <h2 className="text-center text-[28px] font-extrabold leading-snug md:text-[40px]">
            <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,5.4vw,1.75rem)]">{t("단순히 측정하는 에너지가 아닌,")}</span>
            <br />
            <span className="text-orange">{t("행동을 바꾸는 에너지.")}</span>
          </h2>

          <div className="mt-14 grid gap-6">
            {/* POINT 01 — exploded-design.png(설계 분해도) 제공 시 아이콘 대신 이미지 삽입 */}
            <article className="rounded-2xl bg-background/5 p-6 ring-1 ring-background/15 md:p-8">
              <Layers className="size-8 text-orange" aria-hidden />
              <p className="mt-4 text-sm font-bold text-orange">{t("POINT 01 · 상품 정보")}</p>
              <h3 className="mt-2 text-[22px] font-extrabold leading-snug md:text-[26px]">
                <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,5.5vw,1.375rem)]">{t("분전반 커버 하나에 담은")}</span>{" "}
                <br className="md:hidden" />
                {t("에너지 관리")}
              </h3>
              <p className="mt-3 text-background/80">
                <span className="underline underline-offset-4 max-md:whitespace-nowrap max-md:text-[clamp(0.625rem,3.35vw,1rem)]">{t("전력측정기 + 분전반 커버 일체형 디스플레이")}</span>
                <br className="md:hidden" />{t("로 구성")}
              </p>
              <ProductComparison className="mt-6 max-md:-mx-4" />
            </article>
          </div>
        </Container>
      </div>
      <Container>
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
      </Container>
    </section>
  );
}
