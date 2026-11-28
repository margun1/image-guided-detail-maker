import { useEffect, useState } from "react";
import { CTA_URL, PRICE_LINE, PRIMARY_CTA, PRODUCT } from "./shared";

export function StickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => {
      const el = document.getElementById("hero-cta");
      setShow(el ? el.getBoundingClientRect().bottom < 0 : false);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[860px] border-t border-line bg-tone-d/95 transition-transform ${show ? "translate-y-0" : "pointer-events-none translate-y-full"}`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        <div className="min-w-0 flex-1">
          <p className="truncate text-base leading-tight text-ink-3">{PRODUCT}</p>
          <p className="truncate text-[17px] font-extrabold leading-tight text-acc">{PRICE_LINE}</p>
        </div>
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="inline-flex h-[46px] shrink-0 items-center rounded-[6px] bg-acc px-4 text-base font-bold text-tone-d hover:bg-acc-deep"
        >
          <span className="max-w-[44vw] truncate md:max-w-none">{PRIMARY_CTA}</span>
        </a>
      </div>
    </div>
  );
}
