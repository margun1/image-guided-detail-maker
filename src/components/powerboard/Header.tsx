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
      <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-5 md:px-12">
        <a href="#hero" className="flex min-w-0 items-center gap-3 text-navy">
          <Wordmark className="text-sm" />
          <span className="truncate text-sm font-semibold text-ink">POWERBOARD</span>
        </a>
        <nav className="hidden gap-6 md:flex" aria-label="섹션 이동">
          {NAV.map(([h, l]) => (
            <a key={h} href={h} className="text-sm font-medium text-ink hover:text-brand-blue">
              {l}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-md text-navy md:hidden"
          aria-expanded={open}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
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
