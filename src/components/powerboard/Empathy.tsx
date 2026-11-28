import { CheckDot, Pad, Section } from "./shared";

const ITEMS = [
  "이번 달 전기요금은 또 얼마나 나올까요?",
  "지금 우리집은 전기를 얼마나 쓰고 있을까요?",
  "얼마나 더 쓰면 누진요금이 올라갈까요?",
  "지원받은 에너지 바우처, 얼마나 남았을까요?",
  "전기요금 걱정에 여름에는 더위를, 겨울에는 추위를 참으시나요?",
];

export function Empathy() {
  return (
    <Section id="empathy" tone="a">
      <Pad className="text-center">
        <h2 className="text-[22px] font-normal leading-[1.5] text-acc md:text-[40px]">
          전기는 매일 쓰는데,
          <br />
          요금은 왜 한 달 뒤에 알까요?
        </h2>
        <div aria-hidden className="mx-auto my-6 h-10 w-px md:my-14 md:h-[84px]" style={{ background: "linear-gradient(to bottom, transparent, var(--pb-accent))" }} />
        <p className="text-[18px] font-bold leading-[1.5] text-acc md:text-[34px]">
          참으라고 말하지 않습니다.
          <br />
          지금 얼마를 쓰고 있는지 보여줍니다.
        </p>
      </Pad>
      <Pad className="mt-10 md:mt-24">
        <ul className="space-y-[10px] md:space-y-5">
          {ITEMS.map((t) => (
            <li key={t} className="flex items-start gap-3 rounded-[8px] bg-tone-d px-[18px] py-4 md:gap-6 md:px-8 md:py-[26px]">
              <CheckDot />
              <p className="min-w-0 text-[17px] leading-[1.5] text-[#333333] md:text-[27px]">{t}</p>
            </li>
          ))}
        </ul>
      </Pad>
    </Section>
  );
}
