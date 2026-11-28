import { Building2 } from "lucide-react";
import productFront from "@/assets/product-front.jpg.asset.json";
import beforeAfter from "@/assets/before-after-corrected.png.asset.json";
import family from "@/assets/family-energy.png.asset.json";
import senior from "@/assets/senior-warm-room.png.asset.json";
import school from "@/assets/school-lesson.png.asset.json";
import business from "@/assets/business-energy.png.asset.json";
import { CtaButtons, InfoBox, Pad, Photo, PRICE_LINE, Section, STAGED } from "./shared";

const SPECS = [
  ["구성", "전력 측정기와 분전반 커버 일체형 디스플레이"],
  ["외형", "175 × 140 × 26 mm"],
  ["디스플레이", "4.3인치 TFT LCD / 480 × 272"],
  ["프로세서", "ESP32-S3"],
  ["전류 센서", "집게형 CT SCT-013"],
  ["기판", "자체 설계 2층 기판 120 × 74 mm"],
  ["사양 안내", "개발 시제품 사양 (최종 판매 사양 아님). 최종 판매 사양 및 호환 규격은 확정 후 안내합니다."],
  ["배송", "배송 관련 세부 사항은 확정 후 안내합니다."],
  ["교환·반품", "교환·반품 관련 세부 사항은 확정 후 안내합니다."],
  ["품질보증·A/S", "품질보증 및 A/S 관련 사항은 도입 상담 시 확인해 주세요."],
] as const;

const SEGMENTS = [
  { who: "일반 가정 (B2C)", copy: "우리 가족의 전기요금 관리와 에너지 절약.", img: family.url, cap: STAGED, alt: "가족이 함께 에너지 화면을 보는 모습" },
  { who: "기업 (B2B)", copy: "효율적인 에너지 관리의 시작.", img: business.url, cap: STAGED, alt: "사업장에서 함께 스마트 에너지 모니터링 화면을 보며 협업하는 모습" },
  { who: "지자체·공공기관 (B2G)", copy: "에너지 복지에서 탄소중립까지.", img: senior.url, cap: STAGED, alt: "따뜻한 거실의 어르신과 에너지 화면" },
  // school-orange-concept.png 미제공: 교실 이미지로 대체
  { who: "학교 (교육기관)", copy: "선생님과 아이들이 함께 실천하는 에너지 절약.", img: school.url, cap: "학교용 활용 시안 · 화면 수치는 예시입니다.", alt: "교실에서 에너지 절약을 배우는 모습" },
];

const Garamond = ({ children }: { children: string }) => (
  <p className="text-center font-garamond text-[32px] font-semibold uppercase leading-[1.1] tracking-[0.02em] text-ink-3 md:text-[63px]">{children}</p>
);

export function Purchase() {
  return (
    <Section id="purchase" tone="d">
      <Garamond>PRODUCT</Garamond>
      <div className="mt-7 px-4 md:mt-20 md:px-[30px]">
        <Photo src={productFront.url} alt="POWERBOARD 제품 정면" caption="화면 수치는 예시입니다." />
      </div>
      <Pad className="mt-8 text-center md:mt-[60px]">
        <h2 className="font-serif text-[24px] font-bold leading-[1.35] text-ink-1 md:text-[40px]">
          우리 가족을 위한 스마트한 에너지 관리의 시작.
        </h2>
        <p className="mt-2 text-base text-ink-2 md:text-[21px]">스마트폰 앱은 선택, 기본 기능은 제품에서 바로.</p>
        <p className="mt-3 text-[24px] font-extrabold leading-[1.2] text-acc md:text-[38px]">{PRICE_LINE}</p>
      </Pad>

      <div className="mt-14 md:mt-[150px]">
        <Garamond>INFO</Garamond>
        <Pad>
          <hr className="mt-4 border-0 border-t border-line md:mt-[30px]" />
          <table className="mt-2 w-full table-fixed text-left align-top">
            <caption className="sr-only">POWERBOARD 상품 정보</caption>
            <colgroup><col className="w-[34%] md:w-[27%]" /><col /></colgroup>
            <tbody>
              {SPECS.map(([k, v]) => (
                <tr key={k} className="align-top">
                  <th scope="row" className="w-[34%] py-[10px] pr-3 text-base font-bold leading-[1.5] text-[#3e3e3e] md:w-[27%] md:py-[18px] md:text-[22px]">{k}</th>
                  <td className="py-[10px] text-base leading-[1.6] text-[#535353] md:py-[18px] md:text-[19px]">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <InfoBox
            className="mt-6 bg-tone-a md:mt-10"
            title="설치 안내 · 분전반 커버를 바꾸면, 전기가 보입니다."
            items={[
              "설치 가능 여부 및 센서 설치 조건은 사전 상담을 통해 확인해 주세요.",
              "내부 CT 센서는 등록 전기공사업체 등 전문업체의 설치가 필요합니다.",
            ]}
          />
        </Pad>
        {/* install-finished-diagram.jpg 제공 시 비교 이미지 앞에 삽입 */}
        <Photo src={beforeAfter.url} alt="분전반 커버 교체 전과 후 비교" caption="제품 적용 개념 이미지 · 화면 수치는 예시입니다." className="mt-10 md:mt-24" />
      </div>

      <Pad className="mt-14 md:mt-[150px]">
        <h3 className="text-[24px] font-bold leading-[1.35] text-ink-3 md:text-[36px]">04 · 고객별 도입 안내</h3>
        <hr className="mt-4 border-0 border-t border-[#cbcbcb] md:mt-10" />
      </Pad>
      <ul className="mt-6 grid gap-10 md:mt-10 items-start md:grid-cols-2 md:gap-x-5 md:gap-y-14 md:px-14">
        {SEGMENTS.map((s) => (
          <li key={s.who}>
            <Photo src={s.img} alt={s.alt} caption={s.cap} />
            <div className="mt-4 flex items-start gap-3 px-6 md:px-0">
              {s.who.startsWith("기업") && <Building2 className="mt-1 size-5 shrink-0 text-acc" aria-hidden />}
              <div className="min-w-0">
                <p className="text-[17px] font-bold text-ink-1 md:text-[22px]">{s.who}</p>
                <p className="mt-1 text-base text-ink-2 md:text-[20px]">{s.copy}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <Pad className="mt-14 text-center md:mt-[150px]">
        <p className="font-serif text-[28px] font-bold leading-[1.3] text-acc md:text-[54px]">
          에너지가 보이면,
          <br />
          절약이 시작됩니다.
        </p>
        <div className="mt-8 space-y-1 text-base text-ink-2 md:mt-[60px] md:text-[20px]">
          <p className="font-bold">05 · 구매 및 도입 문의</p>
          <p>POWERBOARD의 제품 정보를 더 자세히 알아보세요.</p>
          <p>제품 카탈로그 및 제안서 문의. 기업·공공기관·학교 도입 문의.</p>
          <p>주식회사 에너인프라 공식 홈페이지 바로가기.</p>
        </div>
        <div className="mt-5 md:mt-8">
          <CtaButtons />
        </div>
      </Pad>
    </Section>
  );
}
