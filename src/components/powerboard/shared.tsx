import { useLanguage } from "./language";
import { Check, CircleArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export const CTA_URL = "https://enerinfra.github.io/?lang=ko";
export const CONTACT_URL = "https://enerinfra.github.io/contact.html?lang=ko";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1080px] px-5 md:px-12 ${className}`}>{children}</div>;
}

export function CtaButton({
  children,
  variant = "orange",
  compact = false,
  href = CTA_URL,
}: {
  children: ReactNode;
  variant?: "orange" | "outline";
  compact?: boolean;
  href?: string;
}) {
  const { language } = useLanguage();
  const localizedHref = href === CTA_URL || href === CONTACT_URL
    ? href.replace("lang=ko", `lang=${language}`)
    : href;
  const base =
    "inline-flex min-h-12 items-center justify-center rounded-full py-3 text-base font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 md:text-lg";
  const styles =
    variant === "orange"
      ? `gap-2 bg-orange text-navy hover:bg-orange/85 focus-visible:outline-[color:var(--cta-focus,var(--color-brand-blue))] ${compact ? "px-3" : "px-2 sm:gap-3 sm:px-7"}`
      : "border-2 border-background px-7 text-background hover:bg-background hover:text-navy focus-visible:outline-orange";
  return (
    <a href={localizedHref} target="_blank" rel="noopener noreferrer" className={`${base} ${styles}`}>
      {children}
      {variant === "orange" && (
        <CircleArrowRight
          aria-hidden="true"
          className={`shrink-0 motion-safe:animate-cta-arrow ${compact ? "size-10 md:size-12" : "size-[3.4rem] md:size-16"}`}
        />
      )}
    </a>
  );
}

export function FeatureChecklist({
  items,
  stackOnMobile = false,
  singleRowOnDesktop = false,
  leftStackOnDesktop = false,
}: {
  items: readonly string[];
  stackOnMobile?: boolean;
  singleRowOnDesktop?: boolean;
  leftStackOnDesktop?: boolean;
}) {
  return (
    <ul className={`mx-auto flex w-fit max-w-full flex-wrap justify-center gap-x-5 gap-y-3 rounded-lg bg-brand-neutral px-4 py-3 text-base font-bold text-navy md:text-lg ${
      stackOnMobile ? "max-md:flex-col" : ""
    } ${leftStackOnDesktop ? "md:ml-0 md:flex-col" : ""} ${
      singleRowOnDesktop ? "md:flex-nowrap md:gap-x-2 md:px-2 md:text-xs lg:gap-x-3 lg:px-3 lg:text-sm xl:text-base md:[&>li]:gap-1 md:[&>li]:whitespace-nowrap md:[&>li>span]:size-4" : ""
    }`}>
      {items.map((feature) => (
        <li key={feature} className="flex items-center gap-2 break-keep text-left">
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-orange" aria-hidden="true">
            <Check className="size-3.5" />
          </span>
          {feature}
        </li>
      ))}
    </ul>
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
