import { createContext, useContext, type ReactNode } from "react";
import { translations } from "./translations";

export const LANGUAGES = [
  { code: "ko", label: "한국어" },
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
] as const;

export type Language = (typeof LANGUAGES)[number]["code"];
export type Translate = (original: string) => string;

export function getLanguage(value: unknown): Language {
  return value === "en" || value === "ja" ? value : "ko";
}

export function translate(language: Language, original: string): string {
  if (language === "ko") return original;
  return translations[original]?.[language === "en" ? 0 : 1] ?? original;
}

const LanguageContext = createContext<Language>("ko");

export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);
  const t: Translate = (original) => translate(language, original);
  return { language, t };
}
