import { useLanguage } from "./language";
import { ChevronDown, ChevronUp, Frown, Headphones, Meh, ShieldCheck, Smile, Wrench } from "lucide-react";
import entry2 from "@/assets/entryway-02.webp.asset.json";
import { CONTACT_URL, Container, CtaButton, Figure, Wordmark } from "./shared";
import { Faq } from "./Faq";

const BARS = [
  { label: "설치 전", value: 14.8 },
  { label: "설치 후", value: 13.8 },
] as const;
const MIN = 12;
const MAX = 16;
const SAVINGS = "7.1% 감소";

const USAGE_STATES = [
  { label: "초록색 · 여유", description: "현재 사용 추세라면 이번 달 누진 구간 안입니다.", Icon: Smile, iconColors: "bg-emerald-200 text-emerald-800" },
  { label: "노란색 · 주의", description: "현재 속도로 쓰면 다음 누진 구간에 가까워집니다.", Icon: Meh, iconColors: "bg-yellow-200 text-yellow-800" },
  { label: "빨간색 · 초과", description: "다음 누진 구간에 들어섰습니다. 적용 단가가 올라갑니다.", Icon: Frown, iconColors: "bg-brand-red/25 text-brand-red" },
] as const;

function barHeight(value: number) {
  return `${((value - MIN) / (MAX - MIN)) * 100}%`;
}

export function Trust() {
  const { t } = useLanguage();
  return (
    <section id="trust" className="bg-brand-ivory py-16 md:py-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug text-navy md:text-[40px]">
          <span className="max-md:block max-md:text-left"><span className="text-brand-red">{t("보이는")}</span>{" "}{t("에너지,")}</span>{" "}
          <span className="max-md:block max-md:text-right">{t("달라지는 일상.")}</span>
        </h2>

        {/* 01 후기 — ir-testimonial-excerpt.png / validation-nine-homes.png 제공 시 이 카드 옆에 삽입 */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="@container rounded-2xl bg-background p-6 shadow-sm md:p-8">
            <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("01 · 실제 고객 후기 및 행동 변화")}</p>
            <blockquote className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] whitespace-nowrap text-[min(1.5rem,6.5cqw)] font-extrabold leading-snug text-navy">
              <span>「</span>
              <div>
                {t("화면이")}{" "}<strong className="font-black text-yellow-500">{t("노란색")}</strong>{t("으로 바뀌면")}
                <br />
                <span className="underline underline-offset-4">{t("아이가 먼저 콘센트를 뽑아요.")}</span>」
              </div>
            </blockquote>
            <p className="mt-4 text-ink">{t("아이의 작은 행동에서 시작되는 우리 가족의 에너지 절약.")}</p>
            <dl className="mt-5 grid gap-2">
              {USAGE_STATES.map(({ label, description, Icon, iconColors }) => (
                <div key={label} className="relative overflow-hidden rounded-lg bg-brand-neutral py-2 pr-3 pl-14">
                  <dt className="text-sm font-bold text-navy">
                    <span className={`absolute inset-y-0 left-0 grid w-11 place-items-center ${iconColors}`} aria-hidden="true">
                      <Icon className="size-6" />
                    </span>
                    {t(label)}
                  </dt>
                  <dd className="mt-1 text-xs text-ink">{t(description)}</dd>
                </div>
              ))}
            </dl>
            <figure className="mx-auto mt-5 max-w-xs">
              <video
                aria-label={t("표시선이 초록 구간에서 노랑 구간으로 이동하고 스마일이 노란색으로 바뀐 뒤, 아이가 꽂혀 있던 플러그를 뽑는 연출 영상")}
                className="block aspect-[4/5] w-full rounded-2xl bg-navy"
                controls
                playsInline
                preload="metadata"
                poster="/powerboard-testimonial.webp"
                width={640}
                height={800}
              >
                <source src="/powerboard-testimonial.mp4" type="video/mp4" />
                {t("이 브라우저에서는 영상을 재생할 수 없습니다.")}
              </video>
              <figcaption className="mt-2 text-center text-xs text-brand-slate">{t("제품 사용 연출 영상")}</figcaption>
            </figure>
            <p className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-1 text-xs text-brand-slate">
              <span>{t("출처 :")}</span>
              <span>{t("에너인프라 IR자료(2026.10),")}<br />{t("실증 참여 가정 보호자 반응")}</span>
            </p>
          </article>

          <article className="@container rounded-2xl bg-background p-6 shadow-sm md:p-8">
            <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("02 · 에너지 절감 데이터")}</p>
            <h3 className="mt-3 whitespace-nowrap text-center text-[min(1.5rem,6.1cqw)] font-extrabold leading-[1.6] text-navy">
              {t("첫 실측 3가구,")}
              <br />
              {t("설치 전후 일평균 전력사용량")}
              <br />
              <span className="text-brand-red">{t(SAVINGS)}</span>
            </h3>
            <p className="mt-2 text-center text-ink">{t("하루 평균 14.8kWh → 13.8kWh")}</p>
            <p className="mt-5 text-right text-xs text-brand-slate">{t("세로축 확대 ·")}{" "}{MIN}–{MAX}kWh</p>
            <div className="relative mt-2 flex h-80 items-end gap-8 border-b border-l border-brand-border pl-4" role="img" aria-label={t("전력사용량 그래프 설명")}>
              <span className="pointer-events-none absolute inset-x-0 border-t border-dashed border-brand-slate" style={{ bottom: barHeight(BARS[0].value) }} />
              {BARS.map((b, i) => (
                <div
                  key={b.label}
                  className={`relative flex flex-1 items-center justify-center rounded-t-lg text-center ${i === 0 ? "bg-brand-silver text-navy" : "bg-brand-blue text-white"}`}
                  style={{ height: barHeight(b.value) }}
                >
                  <span className="text-lg font-bold leading-[1.6]">{b.value}kWh</span>
                  {i === 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute bottom-full left-1/2 w-0 whitespace-nowrap text-brand-red"
                      style={{ height: `${((BARS[0].value - b.value) / (b.value - MIN)) * 100}%` }}
                    >
                      <div className="absolute inset-y-0 left-0 w-5 -translate-x-1/2">
                        <span className="absolute inset-y-2 left-1/2 -translate-x-1/2 border-l-[3px] border-current" />
                        <ChevronUp className="absolute top-0 size-5" strokeWidth={3.5} />
                        <ChevronDown className="absolute bottom-0 size-5" strokeWidth={3.5} />
                      </div>
                      <span className="absolute left-3 top-1/2 w-max max-w-[calc(25cqw-0.125rem)] -translate-y-1/2 break-keep bg-background px-1 text-left text-base leading-[1.6] font-black whitespace-normal sm:text-lg">{t(SAVINGS)}</span>
                    </div>
                  )}
                </div>
              ))}
              <span className="absolute bottom-0 right-full mr-1 text-xs text-brand-slate">{MIN}</span>
              <span className="absolute right-full top-0 mr-1 text-xs text-brand-slate">{MAX}</span>
            </div>
            <div className="mt-2 flex gap-8 pl-4 text-center text-sm text-ink">
              {BARS.map((b) => <span key={b.label} className="flex-1">{t(b.label)}</span>)}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-brand-slate">
              {t("3가구 예비 실측 · 설치 전 8/19~31, 설치 후 9/1~14 · 한전 계량기 측정 · 날씨 보정 전(기온 하강 포함).")}
              <br />{t("출처: 에너인프라 POWERBOARD 데모데이 IR")}
            </p>
          </article>
        </div>

        <div className="mt-12">
          <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("03 · 안전성 · 사후관리")}</p>
          <h3 className="mt-2 text-[22px] font-extrabold text-navy md:text-[26px]">
            {t("설치부터 사용까지,")}{" "}
            <br className="md:hidden" />
            {t("안전을 고려한")}{" "}<span className="text-brand-red">{t("에너지 관리")}</span>
          </h3>
          {/* 설치 개념도·CT 원리 도해·시제품 사진 제공 시 이 카드 아래 삽입. 인증서는 취득 확인 후에만 표시 */}
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {([
              [ShieldCheck, t("안전한 에너지 관리를 위해 제품을 검증하고 있습니다.")],
              [Wrench, t("제품 설치 및 사후관리 관련 사항은 문의 상담 시 확인해 주세요.")],
              [Headphones, t("품질보증 및 A/S 관련 사항은 문의 상담 시 확인해 주세요.")],
            ] as const).map(([Icon, t]) => (
              <li key={t} className="flex items-start gap-4 rounded-2xl bg-background p-5">
                <Icon className="mt-1 size-6 shrink-0 text-navy" aria-hidden />
                <p className="min-w-0 text-ink">{t}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="@container min-w-0">
            <p className="text-lg font-bold leading-snug text-navy md:text-xl">04 · BRAND STORY</p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="leading-tight text-navy">
                <Wordmark className="block text-xs sm:text-sm" />
                <p className="mt-1 break-keep text-base/tight font-semibold sm:text-lg/tight">{t("주식회사 에너인프라")}</p>
              </div>
              <img src="/enerinfra-logo.svg" alt={t("ENERINFRA 로고")} width={2048} height={416} className="h-auto w-24 shrink-0 sm:w-28" />
            </div>
            <h3 className="mt-3 text-[22px] font-extrabold leading-[1.6] text-navy md:whitespace-nowrap md:text-[min(1.625rem,5.5cqw)]">
              {t("에너지를 데이터로,")}{" "}
              <br className="md:hidden" />
              {t("관리를 성과로.")}
            </h3>
            <ul className="mt-4 space-y-2 leading-[1.6] text-ink md:text-lg">
              <li>
                <span className="whitespace-nowrap text-[min(1em,4.55cqw)]"><strong>{t("에너지 복지")}</strong>{t("에서")}{" "}<strong>{t("탄소중립")}</strong>{t("까지 생각하는")}</span>
                <br />
                <strong>{t("주식회사 에너인프라")}</strong>
              </li>
              <li>{t("우리집의")}{" "}<strong>{t("작은 절약")}</strong>{t("이 모두의 따뜻한 미래로.")}</li>
              <li>{t("가정에서 학교까지, 함께 만들어가는")}{" "}<strong>{t("탄소중립")}</strong>.</li>
              <li>
                <span className="whitespace-nowrap text-[min(1.125rem,4.15cqw)]">{t("사람을 생각하는 기술, 미래를 생각하는 에너지")}</span>
                <br />
                <strong>{t("주식회사 에너인프라")}</strong>{t("가 함께하겠습니다.")}
              </li>
            </ul>
          </div>
          <Figure src={entry2.url} alt={t("따뜻한 현관에 설치된 POWERBOARD 에너지 모니터")} className="text-ink md:-order-1" />
        </div>

        <Faq />
        <div className="mt-8 text-center">
          <CtaButton href={CONTACT_URL}>
            <span className="text-center text-[1.0625rem] leading-[1.6] md:text-xl">
              POWERBOARD
              <br />
              {t("문의하러가기")}
            </span>
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
