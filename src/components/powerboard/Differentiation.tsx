import type { ReactNode } from "react";
import productFront from "@/assets/product-front.jpg.asset.json";
import living from "@/assets/livingroom-display.png.asset.json";
import child from "@/assets/child-outlet.png.asset.json";
import school from "@/assets/school-lesson.png.asset.json";
import { Pad, Photo, PRODUCT, Section, STAGED } from "./shared";

function Point({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <article className="rounded-[8px] bg-tone-d p-5 md:p-8">
      <p className="text-base font-bold uppercase tracking-[0.1em] text-acc">{label}</p>
      <h3 className="mt-2 text-[17px] font-bold leading-[1.5] text-ink-1 md:text-[27px]">{title}</h3>
      {children}
    </article>
  );
}

export function Differentiation() {
  return (
    <Section id="difference" tone="b" className="md:pb-[130px]">
      <Pad className="text-center">
        <h2 className="text-[17px] font-normal leading-[1.7] text-ink-3 md:text-[29px]">
          단순히 측정하는 에너지가 아닌, 행동을 바꾸는 에너지.
        </h2>
        <p className="mt-2 text-[32px] leading-[1.2] text-[#404040] md:mt-3 md:text-[70px]">
          <span className="font-extrabold">{PRODUCT}</span>
        </p>
      </Pad>

      <Pad className="mt-10 grid gap-[10px] md:mt-24 md:grid-cols-2 md:gap-5">
        {/* POINT 01 — exploded-design.png(설계 분해도) 제공 시 이미지 삽입 */}
        <Point label="POINT 01 · 제품 구조" title="분전반 커버 하나에 담은 에너지 관리.">
          <p className="mt-2 text-base text-ink-2 md:text-[20px]">전력 측정기와 분전반 커버 일체형 디스플레이로 구성했습니다.</p>
        </Point>
        {/* 추후 승인 이미지 voucher-tier-explanation.png 삽입 위치 */}
        <Point label="POINT 02 · 에너지 관리" title="사용량부터 전기요금 정보, 에너지 바우처 연동까지.">
          <p className="mt-2 text-base text-ink-2 md:text-[20px]">전력은 물론, 전기요금과 누진구간까지 한눈에.</p>
          <ul className="mt-3 space-y-1 text-base text-ink-2">
            {["전력 사용량", "누진구간 확인", "에너지 바우처 연동 조건 별도 안내"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="size-1.5 shrink-0 rounded-full bg-acc" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </Point>
      </Pad>

      {/* product-screen.jpg 미제공: 제품 정면 원본으로 대체 */}
      <Photo src={productFront.url} alt="POWERBOARD 제품 화면 확대" caption="실제 제품 화면 · 화면 수치는 예시입니다." className="mt-10 md:mt-24" />

      <Pad className="mt-10 md:mt-24">
        <Point label="POINT 03 · 사용 방식" title="앱을 열 필요 없이, 일상에서 바로 확인하세요." />
      </Pad>
      <Photo src={living.url} alt="따뜻한 거실 벽에 설치된 POWERBOARD 에너지 디스플레이" caption={STAGED} className="mt-6 md:mt-10" />

      <Pad className="mt-10 md:mt-24">
        <Point label="POINT 04 · 생활 속 변화" title="아이가 먼저 콘센트를 뽑습니다.">
          <p className="mt-2 text-base text-ink-4">실증 9가정의 보호자 반응</p>
        </Point>
      </Pad>
      <div className="mt-6 grid gap-10 md:mt-10 md:grid-cols-2 md:gap-5 md:px-14">
        <div>
          <Photo src={child.url} alt="콘센트에 손을 뻗어 플러그를 뽑으려는 아이" caption={STAGED} />
          <p className="mt-4 px-6 text-[17px] font-bold text-ink-1 md:px-0 md:text-[22px]">아이부터 어르신까지, 함께 실천하는 에너지 절약.</p>
        </div>
        <div>
          <Photo src={school.url} alt="교실에서 선생님과 아이들이 에너지 절약을 배우는 모습" caption="학교용 활용 시안 · 화면 수치는 예시입니다." />
          <p className="mt-4 px-6 text-[17px] font-bold text-ink-1 md:px-0 md:text-[22px]">가정에서 학교까지, 절약이 일상이 되는 변화.</p>
          <p className="mt-2 px-6 text-base text-ink-2 md:px-0">학교에서도 선생님과 아이들이 함께 실천하는 탄소중립 에너지 절약을 지향합니다.</p>
        </div>
      </div>
      <Pad className="mt-10 text-center md:mt-24">
        <p className="font-serif text-[22px] font-bold leading-[1.4] text-acc md:text-[36px]">우리집에서 시작되는 작은 변화, 모두의 탄소중립.</p>
      </Pad>
    </Section>
  );
}
