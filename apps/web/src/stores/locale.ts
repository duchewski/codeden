import { create } from "zustand";
import { persist } from "zustand/middleware";
import { translations } from "./locales";

export const SUPPORTED_LOCALES = ["en", "pt-BR", "es"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Runtime guard — persisted data is an arbitrary string, not a Locale. */
export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/** Normalize any persisted/legacy value to a supported locale. */
export function normalizeLocale(value: unknown): Locale {
  return isLocale(value) ? value : "en";
}

export const LOCALE_NAMES: Record<Locale, { name: string; flag: string }> = {
  en: { name: "English", flag: "🇬🇧" },
  "pt-BR": { name: "Português (Brasil)", flag: "🇧🇷" },
  es: { name: "Español", flag: "🇪🇸" },
};

/** Translation function bound to the current locale. */
export type TranslationFn = (key: string, values?: Record<string, string | number>) => string;

/** Translation data structure */
export interface TranslationData {
  [key: string]: string;
}

export { translations } from "./locales";

/**
 * Translate a key to the given locale, falling back to English and then to the key itself.
 * Supports `{placeholders}` — pass values as an optional third argument, e.g.
 * `t("images.engine.agents_use", locale, { engine: "Codex" })`.
 */
export function t(
  key: string,
  locale: Locale = "en",
  values?: Record<string, string | number>,
): string {
  const source = translations.en;
  const current = isLocale(locale) ? translations[locale] : source;
  // hasOwn guards against inherited Object.prototype keys (toString, constructor, __proto__).
  const translation =
    (Object.hasOwn(current, key) && current[key]) ||
    (Object.hasOwn(source, key) && source[key]) ||
    key;
  if (!values) return translation;
  return translation.replace(/\{(\w+)\}/g, (match, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : match,
  );
}

/** Get all supported locales, in display order. */
export function getLocales(): Locale[] {
  return [...SUPPORTED_LOCALES];
}

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationFn;
}

/** Apply locale changes by updating the document lang attribute. */
export function applyLocale(locale: Locale): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = normalizeLocale(locale);
}

/** The locale store, persisted per browser (English default). */
export const useLocaleStore = create<LocaleState>()(
  persist(
    (set, get) => ({
      locale: "en",
      setLocale: (locale) => {
        const next = normalizeLocale(locale);
        set({ locale: next });
        applyLocale(next);
      },
      t: (key, values) => t(key, get().locale, values),
    }),
    {
      name: "codeden.locale",
      version: 1,
      // Reject invalid/legacy persisted shapes instead of trusting them as Locale.
      merge: (persisted, current) => {
        const state = persisted as { state?: { locale?: unknown } } | undefined;
        const locale = normalizeLocale(state?.state?.locale);
        return { ...current, locale };
      },
      migrate: (persisted) => {
        // A future version bump may change the shape; keep only a valid locale.
        const raw = persisted as { state?: { locale?: unknown }; locale?: unknown } | undefined;
        return { state: { locale: normalizeLocale(raw?.state?.locale ?? raw?.locale) } };
      },
    },
  ),
);

/** Hook for using translations with the current locale */
export function useTranslation() {
  const locale = useLocaleStore((s) => s.locale);
  return {
    locale,
    t: (key: string, values?: Record<string, string | number>) => t(key, locale, values),
  };
}
