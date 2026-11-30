import { useLanguage } from "./language";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = [
  ["기존 분전반에도 설치할 수 있나요?", "기존 분전반 커버를 교체하는 방식의 제품입니다. 분전반 규격과 설치 환경에 따라 호환 여부를 사전에 확인해야 합니다."],
  ["설치할 때 별도의 전기공사가 필요한가요?", "분전반 커버 교체와 내부 CT 센서 설치는 구분됩니다. 내부 센서는 등록 전기공사업체 등 전문업체의 설치 조건을 확인해야 합니다. 직접 전기설비를 분해하거나 전선을 만지지 마세요."],
  ["스마트폰 앱을 꼭 설치해야 하나요?", "아닙니다. 스마트폰 앱은 선택 사항이며 기본 기능은 제품 디스플레이에서 확인할 수 있습니다."],
  ["인터넷이 없어도 사용할 수 있나요?", "기본 에너지 모니터링 기능은 인터넷 없이 사용할 수 있습니다. 외부 데이터 연동 기능의 이용 조건은 별도로 확인해야 합니다."],
  ["실제로 전기요금 절약에 도움이 되나요?", "초기 실증 3가구에서 설치 전후 일평균 전력사용량이 7.1% 감소했습니다. 날씨 보정 전 예비 결과이며 동일한 전력사용량 또는 요금 절감을 보장하지 않습니다."],
  ["화면에 표시되는 전기요금은 실제 청구요금과 같나요?", "제품에서 제공하는 전기요금 정보는 참고용입니다. 실제 청구요금과 차이가 발생할 수 있습니다."],
  ["에너지 바우처 잔여량도 확인할 수 있나요?", "공식 에너지 바우처 데이터 연동을 통해 사용량과 잔여량을 확인하는 기능의 세부 이용 조건 및 제공 범위는 확인 후 안내합니다."],
  ["어르신들도 쉽게 사용할 수 있나요?", "별도의 앱을 열지 않고 제품 디스플레이에서 에너지 정보를 확인할 수 있도록 구성했습니다."],
  ["제품의 안전 인증을 받았나요?", "안전 인증 취득 현황은 확인 후 안내합니다."],
  ["고장이나 문제가 발생하면 어떻게 해야 하나요?", "사후관리 및 A/S 관련 세부 사항은 확정 후 안내합니다."],
  ["학교와 공공기관에도 도입할 수 있나요?", "학교와 지자체, 공공기관을 대상으로도 제품 활용을 추진하고 있습니다. 구체적인 도입 가능 여부와 조건은 상담을 통해 확인해 주세요."],
  ["제품 가격과 설치 비용은 얼마인가요?", "현재 판매가격은 미정입니다. 제품 가격 및 설치 비용은 확정 후 안내합니다."],
] as const;

export function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const allOpen = open.size === FAQ.length;
  const toggle = (i: number) =>
    setOpen((prev) => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div id="faq" className="mt-16">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <p className="text-lg font-bold leading-snug text-navy md:text-xl">05 · FAQ</p>
          <h3 className="mt-2 text-[22px] font-extrabold text-navy md:text-[26px]">{t("자주 묻는 질문")}</h3>
        </div>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(FAQ.map((_, i) => i)))}
          className="min-h-11 shrink-0 rounded-full border border-navy px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-background"
        >
          {allOpen ? t("전체 닫기") : t("전체 펼치기")}
        </button>
      </div>
      <ul className="mt-6 divide-y divide-brand-border overflow-hidden rounded-2xl bg-background">
        {FAQ.map(([q, a], i) => {
          const isOpen = open.has(i);
          return (
            <li key={q}>
              <h4>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => toggle(i)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-navy hover:bg-cream md:px-6"
                >
                  <span className="min-w-0">Q. {t(q)}</span>
                  <ChevronDown className={`size-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
              </h4>
              <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="px-5 pb-5 text-ink md:px-6">
                {t(a)}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
