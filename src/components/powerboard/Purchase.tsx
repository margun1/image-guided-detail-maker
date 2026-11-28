import { Truck, Repeat, Headphones, House, Building2, Landmark, School } from "lucide-react";
import productFront from "@/assets/product-front.jpg.asset.json";
import beforeAfter from "@/assets/before-after-corrected.png.asset.json";
import business from "@/assets/business-energy.png.asset.json";
import family from "@/assets/family-energy.png.asset.json";
import senior from "@/assets/senior-warm-room.png.asset.json";
import school from "@/assets/school-lesson.png.asset.json";
import { Container, CtaButton, Figure, STAGED, Wordmark } from "./shared";

const SPECS = [
  ["외형", "175 × 140 × 26 mm"],
  ["디스플레이", "4.3인치 TFT LCD / 480 × 272"],
  ["프로세서", "ESP32-S3"],
  ["전류 센서", "집게형 CT SCT-013"],
  ["기판", "자체 설계 2층 기판 120 × 74 mm"],
] as const;

const SEGMENTS = [
  { Icon: House, who: "일반 가정 (B2C)", copy: "우리 가족의 전기요금 관리와 에너지 절약.", img: family.url, cap: STAGED, alt: "가족이 함께 에너지 화면을 보는 모습" },
  { Icon: Building2, who: "기업 (B2B)", copy: "효율적인 에너지 관리의 시작.", img: business.url, cap: STAGED, alt: "사업장에서 함께 스마트 에너지 모니터링 화면을 보며 협업하는 모습" },
  { Icon: Landmark, who: "지자체·공공기관 (B2G)", copy: "에너지 복지에서 탄소중립까지.", img: senior.url, cap: STAGED, alt: "따뜻한 거실의 어르신과 에너지 화면" },
  // school-orange-concept.png 미제공: 교실 이미지로 대체
  { Icon: School, who: "학교 (교육기관)", copy: "선생님과 아이들이 함께 실천하는 에너지 절약.", img: school.url, cap: "학교용 활용 시안 · 화면 수치는 예시입니다.", alt: "교실에서 에너지 절약을 배우는 모습" },
];

export function Purchase() {
  return (
    <section id="purchase" className="bg-background pt-16 md:pt-24">
      <Container>
        <h2 className="text-center text-[28px] font-extrabold leading-snug text-navy md:text-[40px]">
          우리 가족을 위한
          <br />
          스마트한 에너지 관리의 시작.
        </h2>

        <div className="mt-12 grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <Figure src={productFront.url} alt="POWERBOARD 제품 정면" caption="화면 수치는 예시입니다." contain className="text-ink" />
          <div>
            <p className="text-sm font-bold text-orange-deep">01 · 상품 정보</p>
            <h3 className="mt-2 text-[22px] font-extrabold leading-snug text-navy md:text-[26px]">스마트폰 앱은 선택, 기본 기능은 제품에서 바로.</h3>
            <p className="mt-3 text-ink">전력 측정기와 분전반 커버 일체형 디스플레이.</p>
            <p className="mt-1 text-ink">제품 가격 및 세부 구성은 확정 후 안내합니다.</p>
            <table className="mt-6 w-full text-left text-sm">
              <caption className="mb-2 text-left font-bold text-navy">개발 시제품 사양 (최종 판매 사양 아님)</caption>
              <tbody className="divide-y divide-border border-y border-border">
                {SPECS.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row" className="w-28 py-3 pr-3 font-semibold text-navy">{k}</th>
                    <td className="py-3 text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-muted-foreground">제품 최종 판매 사양 및 호환 규격은 확정 후 안내합니다.</p>
          </div>
        </div>

        <div className="mt-16">
          <p className="text-sm font-bold text-orange-deep">02 · 설치 안내</p>
          <h3 className="mt-2 text-[22px] font-extrabold text-navy md:text-[26px]">분전반 커버를 바꾸면, 전기가 보입니다.</h3>
          <p className="mt-3 text-ink">설치 가능 여부 및 센서 설치 조건은 사전 상담을 통해 확인해 주세요.</p>
          <p className="mt-1 text-ink">내부 CT 센서는 등록 전기공사업체 등 전문업체의 설치가 필요합니다.</p>
          {/* install-finished-diagram.jpg 제공 시 비교 이미지 앞에 삽입 */}
          <Figure src={beforeAfter.url} alt="분전반 커버 교체 전과 후 비교" caption="제품 적용 개념 이미지 · 화면 수치는 예시입니다." contain className="mt-6 text-ink" />
        </div>

        <div className="mt-16">
          <p className="text-sm font-bold text-orange-deep">03 · 구매 및 사후관리</p>
          <h3 className="mt-2 text-[22px] font-extrabold text-navy md:text-[26px]">구매부터 설치, 사용까지 필요한 정보를 확인하세요.</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {([
              [Truck, "배송", "배송 관련 세부 사항은 확정 후 안내합니다."],
              [Repeat, "교환·반품", "교환·반품 관련 세부 사항은 확정 후 안내합니다."],
              [Headphones, "품질보증·A/S", "품질보증 및 A/S 관련 사항은 도입 상담 시 확인해 주세요."],
            ] as const).map(([Icon, t, d]) => (
              <li key={t} className="rounded-2xl bg-cream p-5">
                <Icon className="size-7 text-navy" aria-hidden />
                <p className="mt-3 font-bold text-navy">{t}</p>
                <p className="mt-1 text-sm text-ink">{d}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16">
          <p className="text-sm font-bold text-orange-deep">04 · 고객별 도입 안내</p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {SEGMENTS.map((s) => (
              <li key={s.who} className="flex flex-col overflow-hidden rounded-2xl bg-cream">
                {s.img ? (
                  <figure>
                    <img src={s.img} alt={s.alt} loading="lazy" className="block h-auto w-full rounded-t-2xl" />
                    <figcaption className="px-5 pt-2 text-xs text-muted-foreground">{s.cap}</figcaption>
                  </figure>
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-beige">
                    <s.Icon className="size-20 text-navy" aria-hidden />
                  </div>
                )}
                <div className="flex items-start gap-3 p-5">
                  <s.Icon className="mt-1 size-6 shrink-0 text-orange-deep" aria-hidden />
                  <div className="min-w-0">
                    <p className="font-bold text-navy">{s.who}</p>
                    <p className="text-ink">{s.copy}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="mt-20 bg-navy py-16 text-center text-background md:py-24">
        <Container>
          <ul className="space-y-1 text-background/80 md:text-lg">
            <li>POWERBOARD의 제품 정보를 더 자세히 알아보세요.</li>
            <li>제품 카탈로그 및 제안서 문의.</li>
            <li>기업·공공기관·학교 도입 문의.</li>
            <li>주식회사 에너인프라 공식 홈페이지 바로가기.</li>
          </ul>
          <p className="mt-8 text-[30px] font-extrabold leading-tight md:text-[44px]">
            에너지가 보이면,
            <br />
            <span className="text-orange">절약이 시작됩니다.</span>
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton>우리집 전기요금 다이어트 Let's Go !!</CtaButton>
            <CtaButton variant="outline">에너인프라 공식 홈페이지 바로가기</CtaButton>
          </div>
        </Container>
      </div>

      <footer className="bg-background py-8 text-center">
        <Wordmark className="text-navy" />
        <p className="mt-2 text-sm text-ink">주식회사 에너인프라 · SEE IT. SAVE IT.</p>
      </footer>
    </section>
  );
}
