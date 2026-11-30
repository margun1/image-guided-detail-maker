import { useLanguage } from "./language";
import { ArrowRight } from "lucide-react";

export function ProductComparison({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={`mx-auto grid max-w-3xl grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] items-start gap-2 sm:gap-6 ${className}`}>
      <figure className="row-span-2 grid grid-rows-subgrid">
        <figcaption className="mx-auto w-fit rounded-full bg-brand-border px-1 py-1 text-center text-2xl whitespace-nowrap sm:px-4 font-bold leading-[1.6] text-navy md:text-[28px]">{t("변경 전")}</figcaption>
        <div className="relative aspect-[728/472] self-center overflow-hidden rounded-xl">
          <img
            src="/powerboard-before.webp"
            alt={t("기존 분전반 커버")}
            loading="lazy"
            width={900}
            height={600}
            className="absolute -left-[11.8%] -top-[14.2%] h-auto w-[123.6%] max-w-none"
          />
        </div>
      </figure>
      <ArrowRight className="col-start-2 row-start-2 size-6 self-center text-brand-red sm:size-10" aria-hidden="true" />
      <figure className="row-span-2 grid grid-rows-subgrid">
        <figcaption className="mx-auto w-fit rounded-full bg-enerinfra-orange px-1 py-1 text-center text-2xl whitespace-nowrap sm:px-4 font-bold leading-[1.6] text-navy md:text-[28px]">{t("변경 후")}</figcaption>
        <CroppedProductPhoto alt={t("POWERBOARD로 교체한 분전반 커버")} />
      </figure>
    </div>
  );
}

export function CroppedProductPhoto({ alt, className = "" }: { alt: string; className?: string }) {
  return (
    <div className={`relative aspect-[594/450] overflow-hidden rounded-xl ${className}`}>
      <img
        src="/powerboard-hero.webp"
        alt={alt}
        width={1360}
        height={1156}
        loading="lazy"
        className="absolute -left-[5.3%] -top-[14.5%] h-auto w-[113.2%] max-w-none"
      />
    </div>
  );
}
