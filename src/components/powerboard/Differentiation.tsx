import { useLanguage } from "./language";
import { CroppedProductPhoto, ProductComparison } from "./ProductComparison";
import { CONTACT_URL, Container, CtaButton } from "./shared";

const SPECS = [
  ["외형", "가로 17.5cm × 세로 14cm × 두께 2.6cm"],
  ["디스플레이", "4.3인치 TFT LCD / 480 × 272", "대각선 약 11cm의 컬러 화면"],
  ["프로세서", "ESP32-S3", "전력 데이터를 처리하고 화면을 제어하는 칩"],
  ["전류 센서", "집게형 CT SCT-013", "전선에 집게처럼 끼워 흐르는 전류를 측정하는 센서"],
  ["기판", "자체 설계 2층 기판 120 × 74 mm", "제품 내부의 전자부품과 회로를 연결하는 판"],
] as const;

const INSTALLATION_STEPS: readonly { image: string; title: string; subtitle?: string; description: string }[] = [
  { image: "remove-cover", title: "커버를 뗍니다", description: "기존 분전반 커버의 나사만 풉니다." },
  { image: "attach-sensor", title: "센서를 물립니다", subtitle: "CT클램프(집게형 센서)", description: "CT 클램프를 회로 전선에 끼웁니다. 전선은 그대로입니다." },
  { image: "mount-powerboard", title: "POWERBOARD를 끼웁니다", description: "같은 자리에 장착하면 화면이 켜집니다." },
] as const;

export function Differentiation() {
  const { t, language } = useLanguage();
  return (
    <section id="difference" className="bg-brand-ivory py-16 md:py-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug text-navy md:text-[40px]">
          <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,5.4vw,1.75rem)]">{t("단순히 측정하는 에너지가 아닌,")}</span>
          <br />
          <span className="text-orange-deep">{t("행동을 바꾸는 에너지.")}</span>
        </h2>

        <div className="mt-12">
          <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("01 · 상품정보")}</p>
          <h3 className="mt-2 text-[22px] font-extrabold leading-snug text-navy md:text-[26px]">
            {t("스마트폰 앱은 선택,")}
            <br />
            {t("기본기능은 제품에서 바로.")}
          </h3>
          <p className="mt-3 font-bold text-ink">{t("전력측정기 + 분전반 커버 일체형 디스플레이")}</p>
          <div className="mt-4 grid items-start gap-8 md:grid-cols-2 md:gap-12">
            <CroppedProductPhoto alt={t("POWERBOARD 제품 정면")} className="md:self-center" />
            <div className="@container min-w-0">
              <table className="w-full table-fixed text-left text-base">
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
          </div>
        </div>

        <div className="mt-16">
          <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("02 · 설치 안내")}</p>
          <h3 className="mt-2 text-[22px] font-extrabold text-navy md:text-[26px]">
            {t("분전반 커버를 바꾸는데")}{" "}
            <span className="hand-drawn-circle inline-block text-[1.4em] font-black text-brand-red">{t("단 10분")}</span>{" !!"}
          </h3>
          <p className="mt-3 text-ink">{t("설치 가능 여부 및 센서 설치 조건은 사전 상담을 통해 확인해 주세요.")}</p>
          <ProductComparison className="mt-6" />
        </div>

        <div className="mt-16">
          <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("03 · 설치방법")}</p>
          <h3 className="mt-2 text-[22px] font-extrabold text-navy md:text-[26px]">{t("설치부터 사용까지 정말 간단합니다 !!")}</h3>
          <div className="mt-8 rounded-2xl bg-background px-4 py-8 sm:px-6 md:px-8 md:py-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1 text-xs font-bold tracking-wider text-navy">
                <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
                {t("설치 방법")}
              </p>
              <h4 className="mt-4 text-2xl font-extrabold leading-tight text-navy md:text-4xl">
                {t("커버 하나 바꾸는 시간이면 됩니다.")}
              </h4>
              <p className="mt-3 text-sm text-brand-slate md:text-base">
                {t("전선을 자르지 않습니다. 기존 분전반의 커버를 떼고, 센서를 물리고, POWERBOARD를 끼웁니다.")}
              </p>
            </div>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {INSTALLATION_STEPS.map(({ image, title, subtitle, description }, index) => (
                <li key={image} className="overflow-hidden rounded-2xl border border-brand-border">
                  <img
                    src={`/installation/${image}.svg`}
                    alt=""
                    width={240}
                    height={170}
                    loading="lazy"
                    className="block aspect-[24/17] w-full bg-brand-neutral object-contain"
                  />
                  <div className="border-t border-brand-border p-4 md:p-5">
                    <span className="inline-block rounded-full bg-cream px-3 py-1 text-xs font-bold tracking-wide text-navy">
                      STEP {index + 1}
                    </span>
                    <h5 className="mt-3 font-extrabold text-navy">{t(title)}</h5>
                    {subtitle && <p className="mt-1 text-sm font-semibold text-navy">{t(subtitle)}</p>}
                    <p className="mt-2 text-sm leading-relaxed text-brand-slate">{t(description)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 text-center">
              <CtaButton href={CONTACT_URL} compact>
                {t("우리집 설치 문의하러가기")}
              </CtaButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
