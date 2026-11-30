import { useLanguage } from "./language";
import { Gauge, Layers, HandHeart } from "lucide-react";
import child from "@/assets/child-outlet.png.asset.json";
import school from "@/assets/school-lesson.png.asset.json";
import { ProductComparison } from "./ProductComparison";
import { Container, CtaButton, Figure } from "./shared";

export function Differentiation() {
  const { t } = useLanguage();
  return (
    <section id="difference" className="bg-navy py-16 text-background md:py-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug md:text-[40px]">
          <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,5.4vw,1.75rem)]">{t("단순히 측정하는 에너지가 아닌,")}</span>
          <br />
          <span className="text-orange">{t("행동을 바꾸는 에너지.")}</span>
        </h2>

        <div className="mt-14 grid gap-6">
          {/* POINT 01 — exploded-design.png(설계 분해도) 제공 시 아이콘 대신 이미지 삽입 */}
          <article className="rounded-2xl bg-background/5 p-6 ring-1 ring-background/15 md:p-8">
            <Layers className="size-8 text-orange" aria-hidden />
            <p className="mt-4 text-sm font-bold text-orange">{t("POINT 01 · 제품 구조")}</p>
            <h3 className="mt-2 text-[22px] font-extrabold leading-snug md:text-[26px]">
              <span className="max-md:whitespace-nowrap max-md:text-[clamp(1rem,5.5vw,1.375rem)]">{t("분전반 커버 하나에 담은")}</span>{" "}
              <br className="md:hidden" />
              {t("에너지 관리")}
            </h3>
            <p className="mt-3 text-background/80">
              <span className="underline underline-offset-4 max-md:whitespace-nowrap max-md:text-[clamp(0.625rem,3.35vw,1rem)]">{t("전력측정기 + 분전반 커버 일체형 디스플레이")}</span>
              <br className="md:hidden" />{t("로 구성")}
            </p>
            <ProductComparison className="mt-6 max-md:-mx-4" />
          </article>

          <article className="rounded-2xl bg-background/5 p-6 ring-1 ring-background/15 md:p-8">
            <Gauge className="size-8 text-orange" aria-hidden />
            <p className="mt-4 text-sm font-bold text-orange">{t("POINT 02 · 에너지 관리")}</p>
            <h3 className="mt-2 text-[22px] font-extrabold leading-snug md:text-[26px]">{t("사용량부터 전기요금 정보, 에너지 바우처 정보까지")}</h3>
            <p className="mt-3 text-background/80">{t("전력 · 전기요금 · 누진구간 실시간 확인")}</p>
            {/* 추후 승인 이미지 voucher-tier-explanation.png 삽입 위치 */}
          </article>
        </div>

        <article className="mt-16 px-6 md:px-8">
          <p className="text-sm font-bold text-orange">{t("POINT 03 · 사용 방식")}</p>
          <h3 className="mt-2 text-[clamp(1rem,5vw,1.375rem)] font-extrabold leading-snug md:text-[26px]">{t("앱을 열 필요 없이,")}{" "}<br className="md:hidden" />{t("일상에서 바로 확인하세요.")}</h3>
        </article>

        <div className="mt-16">
          <div className="px-6 md:px-8">
            <HandHeart className="size-8 text-orange" aria-hidden />
            <p className="mt-4 text-sm font-bold text-orange">{t("POINT 04 · 생활 속 변화")}</p>
            <h3 className="mt-2 text-[22px] font-extrabold leading-snug md:text-[26px]">{t("아이가 먼저 콘센트를 뽑습니다.")}</h3>
            <p className="mt-3 text-background/80">{t("실증가구 15가구 중 9가구에서 스마일이 노란색으로 뜨면 아이가 먼저 콘센트를 뽑는다는 의견을 주셨습니다.")}</p>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col">
              <p className="text-lg font-bold md:mt-4">{t("아이부터 어르신까지,")}{" "}<br className="md:hidden" />{t("함께 실천하는 에너지 절약.")}</p>
              <Figure
                src={child.url}
                alt={t("콘센트에 손을 뻗어 플러그를 뽑으려는 아이")}
                className="mt-4 md:-order-1 md:mt-0"
                imgClassName="aspect-square"
              />
            </div>
            <div className="flex flex-col">
              <p className="text-lg font-bold md:mt-4">{t("가정에서 학교까지,")}{" "}<br className="md:hidden" />{t("절약이 일상이 되는 변화.")}</p>
              <p className="mt-2 text-background/80">{t("학교에서도 선생님과 아이들이 함께 실천하는 탄소중립 에너지 절약을 지향합니다.")}</p>
              <Figure
                src={school.url}
                alt={t("교실에서 선생님과 아이들이 에너지 절약을 배우는 모습")}
                className="mt-4 md:-order-1 md:mt-0"
                imgClassName="aspect-square"
              />
            </div>
          </div>
          <p className="mt-12 text-center text-[clamp(1rem,5.2vw,1.25rem)] font-extrabold text-orange md:text-2xl">
            <span className="text-white">{t("우리집에서 시작되는 작은 변화,")}</span>{" "}
            <br className="md:hidden" />
            {t("모두의 탄소중립")}<span className="hidden md:inline">.</span>
          </p>
          <div className="mt-5 text-center [--cta-focus:var(--color-orange)]">
            <CtaButton compact>
              <span className="whitespace-nowrap text-center text-sm leading-[1.6] md:text-base">
                POWERBOARD
                <br />
                {t("설치방법 보러가기")}
              </span>
            </CtaButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
