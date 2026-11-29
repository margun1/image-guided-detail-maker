import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Wordmark } from "./shared";

const NAV = [
  ["#empathy", "고민"],
  ["#solution", "해결"],
  ["#difference", "차별점"],
  ["#trust", "신뢰"],
  ["#purchase", "도입 안내"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-background/95 backdrop-blur">
      <div className="mx-auto max-w-[1080px] px-3 sm:px-5 md:px-12">
        <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1 sm:gap-2">
          <a href="#hero" className="flex w-fit min-w-0 max-w-full flex-col leading-tight text-navy">
            <Wordmark className="text-[0.625rem] sm:text-sm" />
            <span className="mt-1 break-keep text-xs/tight font-semibold sm:text-lg/tight">주식회사 에너인프라</span>
          </a>
          <a href="#hero" className="text-center text-[calc(0.875rem+5pt)] font-black text-navy sm:tracking-wide sm:text-[calc(1.25rem+5pt)]">
            POWERBOARD
          </a>
          <img
            src="/enerinfra-logo.svg"
            alt="ENERINFRA 로고"
            width={2048}
            height={416}
            className="h-auto w-full max-w-44 justify-self-end"
          />
        </div>
        <nav className="hidden h-10 items-center justify-center gap-6 md:flex" aria-label="섹션 이동">
          {NAV.map(([h, l]) => (
            <a key={h} href={h} className="text-sm font-medium text-ink hover:text-brand-blue">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex justify-end md:hidden">
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md text-navy"
            aria-expanded={open}
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-brand-border bg-background px-5 pb-3 md:hidden" aria-label="모바일 섹션 이동">
          {NAV.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 font-medium text-ink">
              {l}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
