import type { ReactNode } from "react";
import { Check } from "lucide-react";

export const CTA_URL = "https://enerinfra.github.io/?lang=ko";
export const PRODUCT = "POWERBOARD";
export const PRIMARY_CTA = "우리집 전기요금 다이어트 Let's Go !!";
export const SECONDARY_CTA = "에너인프라 공식 홈페이지 바로가기";
// 가격 미정: 공개용 대체 문구만 사용
export const PRICE_LINE = "제품 가격은 확정 후 안내합니다.";
export const STAGED = "연출 이미지 · 화면 수치는 예시입니다.";

const TONES = { a: "bg-tone-a", b: "bg-tone-b", c: "bg-tone-c", d: "bg-tone-d" } as const;

export function Section({
  id,
  tone,
  children,
  className = "",
  flushBottom = false,
}: {
  id?: string;
  tone: keyof typeof TONES;
  children: ReactNode;
  className?: string;
  flushBottom?: boolean;
}) {
  return (
    <section id={id} className={`${TONES[tone]} pt-[72px] md:pt-[140px] ${flushBottom ? "" : "pb-[72px] md:pb-[140px]"} ${className}`}>
      {children}
    </section>
  );
}

/** 글 좌우 여백: 휴대폰 24px, PC 56px */
export function Pad({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`px-6 md:px-14 ${className}`}>{children}</div>;
}

/** 원래 비율 그대로(자르기 없음). fade: 위쪽을 섹션 배경색으로 녹이는 비율(%) */
export function Photo({
  src,
  alt,
  caption,
  fade,
  fadeColor = "var(--pb-tone-d)",
  eager = false,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  fade?: number;
  fadeColor?: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="relative">
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
          className="block h-auto w-full"
        />
        {fade ? (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: `linear-gradient(to bottom, ${fadeColor} 0%, transparent ${fade}%)` }}
          />
        ) : null}
      </div>
      {caption && <figcaption className="mt-2 px-6 text-center text-base text-ink-4 md:text-[16px]">{caption}</figcaption>}
    </figure>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-base font-semibold uppercase tracking-[0.18em] text-acc md:text-[17px] ${className}`}>{children}</p>;
}

export function CheckDot({ size = "sm" }: { size?: "sm" | "lg" }) {
  const s = size === "lg" ? "size-11 md:size-14" : "size-[26px] md:size-10";
  return (
    <span className={`flex ${s} shrink-0 items-center justify-center rounded-full bg-acc text-tone-d`} aria-hidden>
      <Check className={size === "lg" ? "size-6 md:size-7" : "size-4 md:size-5"} strokeWidth={2.5} />
    </span>
  );
}

const BTN =
  "inline-flex h-[54px] w-full items-center justify-center rounded-[6px] px-6 text-[17px] font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-acc md:h-[58px] md:w-auto md:min-w-[260px] md:text-[18px]";

export function CtaButtons() {
  return (
    <div className="flex flex-col gap-[10px] md:flex-row md:justify-center md:gap-3">
      <a href={CTA_URL} target="_blank" rel="noopener noreferrer" className={`${BTN} bg-acc text-tone-d hover:bg-acc-deep`} data-primary-cta>
        {PRIMARY_CTA}
      </a>
      <a href={CTA_URL} target="_blank" rel="noopener noreferrer" className={`${BTN} border-[1.5px] border-acc bg-tone-d text-acc`}>
        {SECONDARY_CTA}
      </a>
    </div>
  );
}

/** 사용 안내 상자 (틀 5·6) */
export function InfoBox({ title, items, className = "" }: { title: string; items: readonly string[]; className?: string }) {
  return (
    <div className={`px-5 py-5 md:px-9 md:py-9 ${className}`}>
      <p className="text-base font-bold text-acc md:text-[19px]">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-base text-ink-2 md:text-[20px]">
            <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-acc" aria-hidden />
            <span className="min-w-0">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  // TODO: 공식 로고 파일(enerinfra-logo.png) 제공 시 이 텍스트 워드마크를 원본 로고 이미지로 교체
  return <span className={`font-black tracking-[0.18em] ${className}`}>ENERINFRA</span>;
}
