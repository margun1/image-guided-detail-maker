import { useLanguage } from "./language";
import { Wallet, Activity, ChartNoAxesCombined, HandHeart, Thermometer } from "lucide-react";
import { Container } from "./shared";

const ITEMS = [
  [Wallet, "이번 달 전기요금은 또 얼마나 나올까요?"],
  [Activity, "지금 우리집은 전기를 얼마나 쓰고 있을까요?"],
  [ChartNoAxesCombined, "얼마나 더 쓰면 누진요금이 올라갈까요?"],
  [HandHeart, "지원받은 에너지 바우처, 얼마나 남았을까요?"],
  [Thermometer, "전기요금 걱정에 여름에는 더위를, 겨울에는 추위를 참으시나요?"],
] as const;

export function Empathy() {
  const { t } = useLanguage();
  return (
    <section id="empathy" className="bg-brand-ivory py-16 md:py-24">
      <Container>
        <h2 className="text-center text-[clamp(1.125rem,6vw,1.75rem)] font-extrabold leading-snug text-navy max-md:whitespace-nowrap md:text-[40px]">
          {t("전기는 매일 쓰는데,")}{" "}
          {t("요금은")}
          <br />
          <span className="text-[1.5em] text-brand-red">{t("왜")}</span>{" "}{t("한 달 뒤에 알까요?")}
        </h2>
        {/* 추후 senior-warm-room 외 'senior-hesitation.png'(냉난방을 망설이는 어르신) 제공 시 이 위치에 삽입 */}
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {ITEMS.map(([Icon, text], i) => (
            <li
              key={text}
              className={`flex items-start gap-4 rounded-2xl bg-cream p-5 shadow-sm md:p-6 ${i === 4 ? "md:col-span-2" : ""}`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-orange text-navy">
                <Icon className="size-5" aria-hidden />
              </span>
              <p className="min-w-0 pt-2 text-base font-semibold text-ink md:text-lg">{t(text)}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-12 max-w-3xl text-center text-[clamp(1.25rem,6.5vw,1.5rem)] font-extrabold leading-snug text-navy md:text-4xl">
          {t("참으라고 말하지 않습니다.")}
          <br />
          <span className="text-[1.5em] text-brand-red">{t("지금")}</span>{" "}{t("얼마를 쓰고 있는지")}
          <br />
          {t("보여줍니다.")}
        </p>
      </Container>
    </section>
  );
}
