import family from "@/assets/family-energy.png.asset.json";
import aircon from "@/assets/senior-aircon-heating.png.asset.json";
import entry1 from "@/assets/entryway-01.webp.asset.json";
import beforeAfter from "@/assets/before-after-corrected.png.asset.json";
import { CheckDot, Pad, Photo, Section, STAGED } from "./shared";

const BENEFITS = [
  {
    no: "01",
    label: "BENEFIT 01 · 전기요금 관리",
    title: "고지서보다 먼저 보는 우리집 전기요금.",
    body: [] as string[],
    features: ["실시간 전력사용량", "전기요금 정보", "누진구간 확인"],
    note: "제품의 전기요금 정보는 참고용이며 실제 고지서와 다를 수 있습니다.",
    img: family.url,
    alt: "가족이 함께 분전반 위 POWERBOARD 화면을 보는 모습",
  },
  {
    no: "02",
    label: "BENEFIT 02 · 에너지 복지",
    title: "필요한 에너지는 쓰고, 사용량은 똑똑하게 관리하세요.",
    body: ["어르신의 시원한 여름과 따뜻한 겨울을 위한 에너지 관리."],
    features: ["에너지 바우처 데이터 연동"],
    note: "에너지 바우처 데이터 연동 기능의 세부 이용 조건은 별도 안내합니다.",
    img: aircon.url,
    alt: "냉난방을 사용하는 실내에서 에너지 사용량을 관리하는 모습",
  },
  {
    no: "03",
    label: "BENEFIT 03 · 사용 편의성",
    title: "매일 지나치는 분전반이 에너지 관리 장치로.",
    body: [] as string[],
    features: ["분전반 커버 일체형", "상시 모니터링", "앱과 인터넷 없이도 기본 기능 사용"],
    note: "외부 데이터 연동 기능은 별도 이용 조건이 적용됩니다.",
    img: entry1.url,
    alt: "따뜻한 현관 벽에 설치된 POWERBOARD 에너지 모니터",
  },
];

export function Solution() {
  return (
    <Section id="solution" tone="d" flushBottom>
      <Pad className="text-center">
        <div className="flex justify-center">
          <CheckDot size="lg" />
        </div>
        <h2 className="mt-5 text-[28px] font-bold leading-[1.3] text-ink-1 md:mt-10 md:text-[54px]">
          분전반 커버를 바꾸면,
          <br />
          전기가 보입니다.
        </h2>
      </Pad>
      <div className="mt-10 space-y-10 md:mt-24 md:space-y-24">
        {BENEFITS.map((b) => (
          <article key={b.no}>
            <Pad>
              <div className="rounded-[8px] bg-tone-a p-5 md:p-8">
                <p className="font-serif text-[22px] font-bold text-acc md:text-[30px]">{b.no}</p>
                <p className="mt-1 text-base font-semibold text-ink-3">{b.label}</p>
                <h3 className="mt-2 text-[17px] font-bold leading-[1.5] text-ink-1 md:text-[27px]">{b.title}</h3>
                {b.body.map((t) => (
                  <p key={t} className="mt-2 text-base text-ink-2 md:text-[22px]">{t}</p>
                ))}
                <ul className="mt-4 space-y-2">
                  {b.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-base text-ink-2 md:text-[20px]">
                      <span className="size-1.5 shrink-0 rounded-full bg-acc" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-base text-ink-4">{b.note}</p>
              </div>
            </Pad>
            <Photo src={b.img} alt={b.alt} caption={STAGED} fade={12} className="mt-6 md:mt-10" />
          </article>
        ))}
        <Photo
          src={beforeAfter.url}
          alt="기존 분전반 커버와 POWERBOARD로 교체한 후의 비교"
          caption="제품 적용 개념 이미지 · 화면 수치는 예시입니다."
          className="pb-6 md:pb-10"
        />
      </div>
    </Section>
  );
}
