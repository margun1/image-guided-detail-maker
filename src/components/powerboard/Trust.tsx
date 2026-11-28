import { ShieldCheck, Quote, ChartNoAxesColumn, Wrench } from "lucide-react";
import entry2 from "@/assets/entryway-02.webp.asset.json";
import { InfoBox, Pad, Photo, Section, STAGED } from "./shared";

const BARS = [
  { label: "설치 전", value: 14.8 },
  { label: "설치 후", value: 13.8 },
];
const MAX = 16;

export function Trust() {
  return (
    <Section id="trust" tone="c" className="md:pb-[180px]">
      <Pad>
        <h2 className="text-center font-serif text-[28px] font-bold leading-[1.3] text-acc md:text-[54px]">
          보이는 에너지, 달라지는 일상.
        </h2>
        <hr className="mt-10 border-0 border-t border-line md:mt-[130px] md:border-t-2" />

        {/* ir-testimonial-excerpt.png / validation-nine-homes.png 제공 시 정보 카드 아래 삽입 */}
        <div className="mt-6 grid gap-[10px] md:mt-[46px] md:grid-cols-2 md:gap-5">
          <article className="rounded-[8px] bg-tone-d p-[18px] md:p-7">
            <Quote className="size-6 text-acc md:size-8" aria-hidden />
            <h3 className="mt-3 text-base font-bold text-ink-3 md:text-[20px]">01 · 실제 고객 후기 및 행동 변화</h3>
            <blockquote className="mt-2 text-[18px] font-bold leading-[1.4] text-ink-1 md:text-[24px]">
              “화면이 노란색으로 바뀌면 아이가 먼저 콘센트를 뽑아요.”
            </blockquote>
            <p className="mt-3 text-base text-ink-2 md:text-[21px]">아이가 있는 실증 9가정에서 확인한 자발적인 절약 행동.</p>
            <p className="mt-1 text-base text-ink-2 md:text-[21px]">아이의 작은 행동에서 시작되는 우리 가족의 에너지 절약.</p>
            <p className="mt-3 text-base text-ink-4">출처: 에너인프라 IR자료(2026.10), 실증 참여 가정 보호자 반응</p>
          </article>

          <article className="rounded-[8px] bg-tone-d p-[18px] md:p-7">
            <ChartNoAxesColumn className="size-6 text-acc md:size-8" aria-hidden />
            <h3 className="mt-3 text-base font-bold text-ink-3 md:text-[20px]">02 · 에너지 절감 데이터</h3>
            <p className="mt-2 text-base text-ink-2 md:text-[21px]">첫 실측 3가구, 설치 전후 일평균 전력사용량</p>
            <p className="text-[18px] font-bold text-ink-1 md:text-[24px]">7.1% 감소</p>
            <p className="mt-1 text-base text-ink-2">하루 평균 14.8kWh에서 13.8kWh로.</p>
            <div className="mt-5 flex h-40 items-end gap-6 border-b border-line" role="img" aria-label="일평균 전력사용량: 설치 전 14.8kWh, 설치 후 13.8kWh">
              {BARS.map((b, i) => (
                <div key={b.label} className="flex h-full flex-1 flex-col justify-end text-center">
                  <span className="mb-1 text-base font-bold text-ink-1">{b.value}kWh</span>
                  <div className={i === 0 ? "bg-acc-soft" : "bg-acc"} style={{ height: `${(b.value / MAX) * 100}%` }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-6 text-center text-base text-ink-2">
              {BARS.map((b) => <span key={b.label} className="flex-1">{b.label}</span>)}
            </div>
            <p className="mt-3 text-base text-ink-4">
              3가구 예비 실측 · 설치 전 8/19~31, 설치 후 9/1~14 · 한전 계량기 측정 · 날씨 보정 전(기온 하강 포함). 제품 단독의 인과 효과나 모든 가정의 동일한 절감을 보장하지 않습니다. 출처: 에너인프라 POWERBOARD 데모데이 IR v94, 9쪽
            </p>
          </article>

          <article className="rounded-[8px] bg-tone-d p-[18px] md:p-7">
            <ShieldCheck className="size-6 text-acc md:size-8" aria-hidden />
            <h3 className="mt-3 text-base font-bold text-ink-3 md:text-[20px]">03 · 안전성</h3>
            <p className="mt-2 text-base text-ink-2 md:text-[21px]">설치부터 사용까지, 안전을 고려한 에너지 관리.</p>
            <p className="mt-1 text-base text-ink-2 md:text-[21px]">인증 및 특허 정보는 취득 확인 후 안내합니다.</p>
          </article>

          <article className="rounded-[8px] bg-tone-d p-[18px] md:p-7">
            <Wrench className="size-6 text-acc md:size-8" aria-hidden />
            <h3 className="mt-3 text-base font-bold text-ink-3 md:text-[20px]">사후관리</h3>
            <p className="mt-2 text-base text-ink-2 md:text-[21px]">제품 설치 및 사후관리 관련 사항은 도입 상담 시 확인해 주세요.</p>
          </article>
        </div>
      </Pad>

      <Pad className="mt-10 md:mt-24">
        <Photo src={entry2.url} alt="따뜻한 현관에 설치된 POWERBOARD 에너지 모니터" caption={STAGED} />
      </Pad>

      <Pad className="mt-10 md:mt-24">
        <InfoBox
          className="bg-tone-d"
          title="안전 안내"
          items={["안전한 에너지 관리를 위해 제품을 검증하고 있습니다.", "품질보증 및 A/S 관련 사항은 도입 상담 시 확인해 주세요."]}
        />
      </Pad>
    </Section>
  );
}
