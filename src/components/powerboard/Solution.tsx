import { useLanguage, type Translate } from "./language";
import { ArrowRight } from "lucide-react";
import family from "@/assets/family-energy.png.asset.json";
import entry1 from "@/assets/entryway-01.webp.asset.json";
import { Container, FeatureChecklist, Figure } from "./shared";

const COMPARISON_FEATURES = [
  ["지금 쓰는 전력 확인", 3],
  ["전기기기를 켜고 끌 때 사용량 변화 확인", 2],
  ["누진 구간을 한눈에 확인", 3],
  ["앱을 열지 않고 집 안에서 바로 확인", 2],
  ["설치·이용 시작", 3],
  ["에너지바우처 사용액·잔액 확인", 2],
] as const;

function getBenefits(t: Translate) {
  return [
    {
      no: t("혜택 01 · 전기요금 관리"),
      title: <>{t("고지서보다")}{" "}<span className="text-[1.2em] font-black text-brand-red">{t("먼저 보는")}</span><br />{t("우리집 전기요금")}</>,
      body: [],
      features: [t("실시간 전력 사용량"), t("전기요금 정보"), t("누진구간 확인")],
      img: family.url,
      alt: t("가족이 함께 분전반 위 POWERBOARD 화면을 보는 모습"),
    },
    {
      no: t("혜택 02 · 에너지 복지"),
      title: (
        <>
          {t("필요한 에너지는 쓰고,")}{" "}
          <br className="md:hidden" />
          {t("사용량은")}{" "}<span className="text-[1.2em] font-black text-brand-red">{t("똑똑")}</span>{t("하게 관리하세요!")}
        </>
      ),
      body: [t("에너지바우처 사용량과 잔여량을 한 눈에 확인!!")],
      features: [t("에너지 바우처")],
      visual: (
        <figure className="grid grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] items-center gap-2 sm:gap-3">
          <img
            src="/powerboard-voucher.webp"
            alt={t("스마트폰의 에너지바우처 잔액과 사용 내역 화면")}
            width={960}
            height={960}
            loading="lazy"
            className="h-auto w-full rounded-xl"
          />
          <ArrowRight className="size-6 text-brand-red" aria-hidden="true" />
          <img
            src="/powerboard-hero.webp"
            alt={t("POWERBOARD 분전반 커버 일체형 디스플레이 제품 정면")}
            width={1360}
            height={1156}
            loading="lazy"
            className="h-auto w-full rounded-xl"
          />
        </figure>
      ),
    },
    {
      no: t("혜택 03 · 사용 편의성"),
      title: <>{t("매일 지나치는 분전반이")}<br /><span className="text-brand-red">{t("에너지관리장치")}</span>{t("로")}</>,
      body: [],
      features: [t("분전반 커버 일체형"), t("상시 모니터링"), t("앱과 인터넷 없이도 기본 기능 사용")],
      img: entry1.url,
      alt: t("따뜻한 현관 벽에 설치된 POWERBOARD 에너지 모니터"),
    },
  ];
}

export function Solution() {
  const { t } = useLanguage();
  return (
    <section id="solution" className="bg-background py-16 md:py-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug text-navy md:text-[40px]">
          {t("분전반 커버를 바꾸는데")}{" "}
          <span className="hand-drawn-circle inline-block text-[1.4em] font-black text-brand-red">{t("단 10분")}</span>{" !!"}
        </h2>
        <div className="mt-14 space-y-16 md:space-y-24">
          {getBenefits(t).map((b, i) => (
            <article key={b.no} className={`grid items-center gap-8 md:gap-12 ${i === 0 ? "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : i === 1 ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "md:grid-cols-2"}`}>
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
              <div className={i === 1 ? "" : "md:-order-1"}>
                {"visual" in b ? b.visual : (
                  <Figure src={b.img} alt={b.alt} className="overflow-hidden rounded-2xl" imgClassName="aspect-square" />
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-3xl md:mt-24">
          <table aria-describedby="comparison-rating-note" className="w-full table-fixed text-left text-sm sm:text-base">
            <caption className="mb-4 text-center text-xl font-extrabold text-navy md:text-2xl">
              {t("○비교기능")}
            </caption>
            <thead className="bg-brand-neutral text-navy">
              <tr>
                <th scope="col" className="w-1/2 px-3 py-3 text-center">{t("비교기능")}</th>
                <th scope="col" className="px-1 py-3 text-left">{t("한전·한전ON")}</th>
                <th scope="col" className="px-1 py-3 text-left">{t("파워보드")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border border-b border-brand-border">
              {COMPARISON_FEATURES.map(([feature, kepco]) => (
                <tr key={feature}>
                  <th scope="row" className="break-keep px-3 py-3 text-left font-semibold text-ink">{t(feature)}</th>
                  {[kepco, 5].map((score, column) => (
                    <td key={column} className="px-1 py-3 text-center text-xs whitespace-nowrap sm:text-lg">
                      <span className="sr-only">{score} / 5</span>
                      <span aria-hidden="true" className="text-orange-deep">{"★".repeat(score)}</span>
                      <span aria-hidden="true" className="text-brand-slate">{"☆".repeat(5 - score)}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p id="comparison-rating-note" className="mt-3 text-xs leading-relaxed text-brand-slate">
            {t("별점은 가정에서 정보를 확인하기 쉬운 정도를 보여주는 비교 예시입니다. 한전의 조회 기능은 계량기와 서비스 조건에 따라 달라지며, 에너지바우처는 한전ON 직접 조회 여부 미확인 상태입니다. 파워보드의 에너지바우처 별점은 연동이 제공되는 경우를 기준으로 합니다.")}
          </p>
        </div>
      </Container>
    </section>
  );
}
