import { useId, useState } from "react";
import { useLanguage } from "./language";
import { Frown, Headphones, Meh, ShieldCheck, Smile, Wrench } from "lucide-react";
import entry2 from "@/assets/entryway-02.webp.asset.json";
import { CONTACT_URL, Container, CtaButton, Figure, Wordmark } from "./shared";
import { Faq } from "./Faq";

const USAGE_STATES = [
  { label: "초록색 · 여유", description: "현재 사용 추세라면 이번 달 누진 구간 안입니다.", Icon: Smile, iconColors: "bg-emerald-200 text-emerald-800" },
  { label: "노란색 · 주의", description: "현재 속도로 쓰면 다음 누진 구간에 가까워집니다.", Icon: Meh, iconColors: "bg-yellow-200 text-yellow-800" },
  { label: "빨간색 · 초과", description: "다음 누진 구간에 들어섰습니다. 적용 단가가 올라갑니다.", Icon: Frown, iconColors: "bg-brand-red/25 text-brand-red" },
] as const;

function groupDigits(digits: string) {
  return digits.replace(/\B(?=(?:[0-9]{3})+(?![0-9]))/g, ",");
}

function BillSavingsCalculator() {
  const { language, t } = useLanguage();
  const inputId = useId();
  const [billInput, setBillInput] = useState("");
  const amount = billInput.trim();
  const isValid = /^(?:[0-9]{1,12}|[0-9]{1,3}(?:,[0-9]{3}){1,3})$/.test(amount);
  const bill = isValid ? Number(amount.replaceAll(",", "")) : null;
  const savings = bill === null ? null : Math.round((bill * 71) / 1000);
  const number = new Intl.NumberFormat(language);
  const [beforeSavings, beforeBill, afterBill] = t(
    "이번 달 우리집 예상 절감액은 {savings}원이고, 절감 후 예상 전기요금은 {bill}원입니다.",
  ).split(/\{savings\}|\{bill\}/);

  function appendDigit(digit: string) {
    setBillInput((current) => {
      const digits = current.trim().replaceAll(",", "");
      const next = /^[0-9]{0,12}$/.test(digits) ? digits + digit : digit;
      return next.length <= 12 ? groupDigits(next) : current;
    });
  }

  return (
    <div className="mt-6 rounded-xl bg-brand-neutral p-4 sm:p-5">
      <label htmlFor={inputId} className="block font-bold text-navy">
        {t("우리집 지난달 월 전기요금을 입력해보세요")}
      </label>
      <div className="relative mt-3">
        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={t("금액 입력")}
          aria-invalid={amount !== "" && !isValid}
          aria-describedby={`${inputId}-hint`}
          className="w-full rounded-lg border-2 border-brand-slate bg-background py-3 pr-16 pl-3 text-lg font-semibold text-ink placeholder:font-normal placeholder:text-brand-slate focus:border-brand-blue focus-visible:outline-2 focus-visible:outline-brand-blue"
          value={billInput}
          onChange={(event) => setBillInput(event.target.value)}
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-semibold text-navy">
          {t("원")}
        </span>
      </div>
      <p id={`${inputId}-hint`} className="mt-2 text-sm text-brand-slate">
        {t("전기요금은 원 단위로 입력해 주세요. 입력한 요금에 7.1%를 적용해 계산합니다.")}
      </p>
      <div aria-live="polite" aria-atomic="true" className="mt-4 rounded-xl border border-brand-border bg-background p-4 font-semibold leading-relaxed text-navy">
        {bill !== null && savings !== null ? (
          <p>
            {beforeSavings}
            <strong className="text-brand-red">{number.format(savings)}</strong>
            {beforeBill}
            <strong className="text-brand-red">{number.format(bill - savings)}</strong>
            {afterBill}
          </p>
        ) : (
          <p>
            {amount === ""
              ? t("금액을 입력하면 이번 달 예상 절감액과 절감 후 예상 전기요금이 표시됩니다.")
              : t("전기요금을 12자리 이하의 숫자로 입력해 주세요.")}
          </p>
        )}
      </div>
      <div
        role="group"
        aria-label={t("계산기 숫자판")}
        className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-pink-200 bg-pink-100 p-3 shadow-sm"
      >
        {["7", "8", "9", "4", "5", "6", "1", "2", "3", "AC", "0", "⌫"].map((key, index) => (
          <button
            key={key}
            type="button"
            aria-label={key === "AC" ? t("전체 지우기") : key === "⌫" ? t("마지막 자리 지우기") : undefined}
            className={`min-h-11 rounded-xl border-b-2 border-black/15 text-lg font-bold text-navy shadow-sm hover:brightness-95 focus-visible:outline-2 focus-visible:outline-navy active:translate-y-px ${["bg-sky-100", "bg-violet-100", "bg-amber-50"][index % 3]}`}
            onClick={() => {
              if (key === "AC") setBillInput("");
              else if (key === "⌫") setBillInput((current) => groupDigits(current.trim().replaceAll(",", "").slice(0, -1)));
              else appendDigit(key);
            }}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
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
                aria-label={t("표시선이 초록 구간에서 노랑 구간으로 이동하고 스마일이 노란색으로 바뀐 뒤, 플러그를 뽑은 아이가 나오는 연출 영상")}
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
          </article>

          <article className="@container rounded-2xl bg-background p-6 shadow-sm md:p-8">
            <p className="text-lg font-bold leading-snug text-navy md:text-xl">{t("02 · 에너지 절감 데이터")}</p>
            <h3 className="mt-3 whitespace-nowrap text-center text-[min(1.5rem,6.1cqw)] font-extrabold leading-[1.6] text-navy">
              {t("첫 실측 3가구,")}
              <br />
              {t("설치 전후 일평균 전력사용량")}
              <br />
              <span className="text-brand-red">{t("7.1% 감소")}</span>
            </h3>
            <p className="mt-2 text-center text-ink">{t("하루 평균 14.8kWh → 13.8kWh")}</p>
            <BillSavingsCalculator />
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
