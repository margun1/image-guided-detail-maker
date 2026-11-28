import type { ReactNode } from "react";

export const CTA_URL = "https://enerinfra.github.io/?lang=ko";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1080px] px-5 md:px-12 ${className}`}>{children}</div>;
}

export function CtaButton({ children, variant = "orange" }: { children: ReactNode; variant?: "orange" | "outline" }) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-base font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-orange md:text-lg";
  const styles =
    variant === "orange"
      ? "bg-orange text-navy hover:bg-orange/85"
      : "border-2 border-background text-background hover:bg-background hover:text-navy";
  return (
    <a href={CTA_URL} target="_blank" rel="noopener noreferrer" className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

export function Figure({
  src,
  alt,
  caption,
  eager = false,
  className = "",
  contain = false,
  imgClassName = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  eager?: boolean;
  className?: string;
  contain?: boolean;
  imgClassName?: string;
}) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className={`h-auto w-full rounded-2xl ${contain ? "object-contain" : "object-cover"} ${imgClassName}`}
      />
      {caption && <figcaption className="mt-2 text-xs opacity-70 md:text-sm">{caption}</figcaption>}
    </figure>
  );
}

export const STAGED = "연출 이미지 · 화면 수치는 예시입니다.";

export function Wordmark({ className = "" }: { className?: string }) {
  // TODO: 공식 로고 파일(enerinfra-logo.png) 제공 시 이 텍스트 워드마크를 원본 로고 이미지로 교체
  return <span className={`font-black tracking-[0.18em] ${className}`}>ENERINFRA</span>;
}
