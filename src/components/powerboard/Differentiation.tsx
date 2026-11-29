import { Gauge, Layers, HandHeart } from "lucide-react";
import productFront from "@/assets/product-front.jpg.asset.json";
import child from "@/assets/child-outlet.png.asset.json";
import school from "@/assets/school-lesson.png.asset.json";
import { Container, CtaButton, Figure } from "./shared";

export function Differentiation() {
  return (
    <section id="difference" className="bg-navy py-16 text-background md:py-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug md:text-[40px]">
          <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,5.4vw,1.75rem)]">단순히 측정하는 에너지가 아닌,</span>
          <br />
          <span className="text-orange">행동을 바꾸는 에너지.</span>
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* POINT 01 — exploded-design.png(설계 분해도) 제공 시 아이콘 대신 이미지 삽입 */}
          <article className="rounded-2xl bg-background/5 p-6 ring-1 ring-background/15 md:p-8">
            <Layers className="size-8 text-orange" aria-hidden />
            <p className="mt-4 text-sm font-bold text-orange">POINT 01 · 제품 구조</p>
            <h3 className="mt-2 text-[22px] font-extrabold leading-snug md:text-[26px]">
              <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,5.5vw,1.375rem)]">분전반 커버 하나에 담은</span>{" "}
              <br className="md:hidden" />
              에너지 관리
            </h3>
            <p className="mt-3 text-background/80">
              <span className="max-md:whitespace-nowrap max-md:text-[clamp(0.625rem,3.35vw,1rem)]">전력측정기 + 분전반 커버 일체형 디스플레이</span>
              <br className="md:hidden" />로 구성
            </p>
          </article>

          <article className="rounded-2xl bg-background/5 p-6 ring-1 ring-background/15 md:p-8">
            <Gauge className="size-8 text-orange" aria-hidden />
            <p className="mt-4 text-sm font-bold text-orange">POINT 02 · 에너지 관리</p>
            <h3 className="mt-2 text-[22px] font-extrabold leading-snug md:text-[26px]">사용량부터 전기요금 정보, 에너지 바우처 정보까지</h3>
            <p className="mt-3 text-background/80">전력 · 전기요금 · 누진구간 실시간 확인</p>
            {/* 추후 승인 이미지 voucher-tier-explanation.png 삽입 위치 */}
            <ul className="mt-5 grid grid-cols-2 gap-2 text-sm font-semibold">
              <li className="col-span-2 text-center [--cta-focus:var(--color-orange)]">
                <CtaButton compact>
                  <span className="whitespace-nowrap text-center text-sm leading-[1.6] md:text-base">
                    우리집 전기요금
                    <br />
                    실시간 확인하러 Go !!
                  </span>
                </CtaButton>
              </li>
              {["누진구간 확인", "에너지 바우처"].map((t) => (
                <li key={t} className="rounded-xl bg-orange px-3 py-3 text-center text-navy">{t}</li>
              ))}
            </ul>
          </article>
        </div>

        {/* product-screen.jpg 미제공: 제품 정면 원본으로 대체 */}
        <div className="mx-auto mt-10 max-w-xl rounded-2xl bg-background p-4">
          <Figure src={productFront.url} alt="POWERBOARD 제품 화면 확대" contain className="text-ink" />
        </div>

        <article className="mt-16">
          <p className="text-sm font-bold text-orange">POINT 03 · 사용 방식</p>
          <h3 className="mt-2 text-[22px] font-extrabold leading-snug md:text-[26px]">앱을 열 필요 없이, 일상에서 바로 확인하세요.</h3>
        </article>

        <div className="mt-16">
          <HandHeart className="size-8 text-orange" aria-hidden />
          <p className="mt-4 text-sm font-bold text-orange">POINT 04 · 생활 속 변화</p>
          <h3 className="mt-2 text-[22px] font-extrabold leading-snug md:text-[26px]">아이가 먼저 콘센트를 뽑습니다.</h3>
          <p className="mt-2 text-sm text-background/70">실증 9가정의 보호자 반응</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <Figure
                src={child.url}
                alt="콘센트에 손을 뻗어 플러그를 뽑으려는 아이"
                imgClassName="aspect-square"
              />
              <p className="mt-4 text-lg font-bold">아이부터 어르신까지, 함께 실천하는 에너지 절약.</p>
            </div>
            <div>
              <Figure
                src={school.url}
                alt="교실에서 선생님과 아이들이 에너지 절약을 배우는 모습"
                imgClassName="aspect-square"
              />
              <p className="mt-4 text-lg font-bold">가정에서 학교까지, 절약이 일상이 되는 변화.</p>
              <p className="mt-2 text-background/80">학교에서도 선생님과 아이들이 함께 실천하는 탄소중립 에너지 절약을 지향합니다.</p>
            </div>
          </div>
          <p className="mt-12 flex items-center justify-center gap-2 text-center text-xl font-extrabold text-orange md:text-2xl">
            우리집에서 시작되는 작은 변화, 모두의 탄소중립.
          </p>
        </div>
      </Container>
    </section>
  );
}
