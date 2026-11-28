import family from "@/assets/family-energy.png.asset.json";
import senior from "@/assets/senior-aircon-heating.png.asset.json";
import entry1 from "@/assets/entryway-01.webp.asset.json";
import beforeAfter from "@/assets/before-after-corrected.png.asset.json";
import { Container, Figure, STAGED } from "./shared";

const BENEFITS = [
  {
    no: "BENEFIT 01 · 전기요금 관리",
    title: "고지서보다 먼저 보는 우리집 전기요금.",
    body: [],
    features: ["실시간 전력사용량", "전기요금 정보", "누진구간 확인"],
    note: "제품의 전기요금 정보는 참고용이며 실제 고지서와 다를 수 있습니다.",
    img: family.url,
    alt: "가족이 함께 분전반 위 POWERBOARD 화면을 보는 모습",
    imgClass: "",
  },
  {
    no: "BENEFIT 02 · 에너지 복지",
    title: "필요한 에너지는 쓰고, 사용량은 똑똑하게 관리하세요.",
    body: ["어르신의 시원한 여름과 따뜻한 겨울을 위한 에너지 관리."],
    features: ["에너지 바우처 데이터 연동"],
    note: "에너지 바우처 데이터 연동 기능의 세부 이용 조건은 별도 안내합니다.",
    img: senior.url,
    alt: "냉난방을 사용하는 실내에서 에너지 사용량을 관리하는 모습",
    // 원본(1181x1181)의 상하 흰 레터박스(221px/222px)를 잘라 사진 내용만 보이고, 둥근 모서리가 드러나게 함
    imgClass: "aspect-[1181/738]",
  },
  {
    no: "BENEFIT 03 · 사용 편의성",
    title: "매일 지나치는 분전반이 에너지 관리 장치로.",
    body: [],
    features: ["분전반 커버 일체형", "상시 모니터링", "앱과 인터넷 없이도 기본 기능 사용"],
    note: "외부 데이터 연동 기능은 별도 이용 조건이 적용됩니다.",
    img: entry1.url,
    alt: "따뜻한 현관 벽에 설치된 POWERBOARD 에너지 모니터",
    imgClass: "",
  },
];

export function Solution() {
  return (
    <section id="solution" className="bg-background py-16 md:py-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug text-navy md:text-[40px]">
          분전반 커버를 바꾸면,
          <br />
          전기가 보입니다.
        </h2>
        <div className="mt-14 space-y-16 md:space-y-24">
          {BENEFITS.map((b, i) => (
            <article key={b.no} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <Figure src={b.img} alt={b.alt} caption={STAGED} className="text-ink" imgClassName={b.imgClass} />
              </div>
              <div>
                <p className="text-sm font-bold text-orange-deep">{b.no}</p>
                <h3 className="mt-2 text-[22px] font-extrabold leading-snug text-navy md:text-[26px]">{b.title}</h3>
                {b.body.map((t) => (
                  <p key={t} className="mt-3 text-ink md:text-lg">{t}</p>
                ))}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {b.features.map((f) => (
                    <li key={f} className="rounded-full bg-cream px-4 py-2 text-sm font-semibold text-navy">{f}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">{b.note}</p>
              </div>
            </article>
          ))}
        </div>
        <Figure
          src={beforeAfter.url}
          alt="기존 분전반 커버와 POWERBOARD로 교체한 후의 비교"
          caption="제품 적용 개념 이미지 · 화면 수치는 예시입니다."
          contain
          className="mt-16 text-ink md:mt-24"
        />
      </Container>
    </section>
  );
}
