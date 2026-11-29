import { CircleArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export const CTA_URL = "https://enerinfra.github.io/?lang=ko";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1080px] px-5 md:px-12 ${className}`}>{children}</div>;
}

export function CtaButton({ children, variant = "orange" }: { children: ReactNode; variant?: "orange" | "outline" }) {
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-base font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 md:text-lg";
  const styles =
    variant === "orange"
      ? "group/cta gap-3 bg-orange text-navy hover:bg-orange/85 focus-visible:outline-[color:var(--cta-focus,var(--color-brand-blue))]"
      : "border-2 border-background text-background hover:bg-background hover:text-navy focus-visible:outline-orange";
  return (
    <a href={CTA_URL} target="_blank" rel="noopener noreferrer" className={`${base} ${styles}`}>
      {children}
      {variant === "orange" && (
        <CircleArrowRight
          aria-hidden="true"
          className="size-5 shrink-0 motion-safe:group-hover/cta:animate-cta-arrow motion-safe:group-focus-visible/cta:animate-cta-arrow"
        />
      )}
    </a>
  );
}

export function Figure({
  src,
  alt,
  eager = false,
  className = "",
  contain = false,
  imgClassName = "",
}: {
  src: string;
  alt: string;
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
    </figure>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  // TODO: 공식 로고 파일(enerinfra-logo.png) 제공 시 이 텍스트 워드마크를 원본 로고 이미지로 교체
  return <span className={`font-black tracking-[0.18em] ${className}`}>ENERINFRA</span>;
}
