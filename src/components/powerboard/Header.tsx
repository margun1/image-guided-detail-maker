import { LANGUAGES, useLanguage } from "./language";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Menu, X } from "lucide-react";
import { Wordmark } from "./shared";

const NAV = [
  ["#empathy", "에너지 고민"],
  ["#solution", "핵심 혜택"],
  ["#difference", "제품 특징"],
  ["#purchase", "문의상담"],
  ["#trust", "실증 및 성과"],
  ["#faq", "FAQ"],
] as const;

export function Header() {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-background/95 backdrop-blur">
      <div className="mx-auto max-w-[1080px] px-3 sm:px-5 md:px-12">
        <nav aria-label={t("언어 선택")} className="flex h-8 items-center justify-end gap-1">
          {LANGUAGES.map(({ code, label }) => (
            <Link
              key={code}
              to="/"
              search={{ lang: code }}
              hrefLang={code}
              lang={code}
              aria-current={language === code ? "page" : undefined}
              className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-semibold text-navy hover:bg-brand-neutral aria-[current=page]:bg-cream"
            >
              {language === code && <Check className="size-3.5" aria-hidden="true" />}
              {label}
            </Link>
          ))}
        </nav>
        <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 sm:gap-2">
          <a href="#hero" className="flex w-fit min-w-0 max-w-full flex-col leading-tight text-navy">
            <Wordmark className="text-[0.625rem] sm:text-sm" />
            <span className="mt-1 break-keep text-xs/tight font-semibold sm:text-lg/tight">{t("주식회사 에너인프라")}</span>
          </a>
          <a href="#hero" className="text-center text-[calc(0.875rem+5pt)] font-black text-navy sm:tracking-wide sm:text-[calc(1.25rem+5pt)]">
            POWERBOARD
          </a>
          <img
            src="/enerinfra-logo.svg"
            alt={t("ENERINFRA 로고")}
            width={2048}
            height={416}
            className="h-auto w-full max-w-44 justify-self-end"
          />
        </div>
        <nav className="hidden h-10 items-center justify-center gap-4 md:flex lg:gap-6" aria-label={t("섹션 이동")}>
          {NAV.map(([h, l]) => (
            <a key={h} href={h} className="text-sm font-medium text-ink hover:text-brand-blue">
              {t(l)}
            </a>
          ))}
        </nav>
        <div className="flex justify-end md:hidden">
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md text-navy"
            aria-expanded={open}
            aria-label={open ? t("메뉴 닫기") : t("메뉴 열기")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-brand-border bg-background px-5 pb-3 md:hidden" aria-label={t("모바일 섹션 이동")}>
          {NAV.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 font-medium text-ink">
              {t(l)}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
