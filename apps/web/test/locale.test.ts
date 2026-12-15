import { describe, expect, it } from "vitest";
import { isLocale, normalizeLocale, SUPPORTED_LOCALES, t, translations } from "@/stores/locale";

const locales = SUPPORTED_LOCALES;

/** Extract {placeholder} names from a translation string. */
function placeholders(text: string): string[] {
  return [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1] ?? "").sort();
}

describe("translations", () => {
  it("keeps en, pt-BR and es in sync", () => {
    const enKeys = Object.keys(translations.en).sort();
    for (const locale of locales) {
      expect(Object.keys(translations[locale]).sort()).toEqual(enKeys);
    }
  });

  it("returns the translation for the selected locale", () => {
    expect(t("settings.section.language", "en")).toBe("Language");
    expect(t("settings.section.language", "pt-BR")).toBe("Idioma");
    expect(t("settings.section.language", "es")).toBe("Idioma");
  });

  it("falls back to English for a key missing in the selected locale", () => {
    // Inject a key only in English, then verify the fallback and restore.
    const key = "__test_fallback_only__";
    translations.en[key] = "English fallback";
    try {
      expect(t(key, "pt-BR")).toBe("English fallback");
    } finally {
      delete translations.en[key];
    }
  });

  it("returns the key itself when it is missing everywhere", () => {
    expect(t("no.such.key", "en")).toBe("no.such.key");
  });

  it("does not resolve inherited Object.prototype keys", () => {
    expect(t("toString", "en")).toBe("toString");
    expect(t("constructor", "pt-BR")).toBe("constructor");
    expect(() => t("__proto__", "en", { x: 1 })).not.toThrow();
  });

  it("substitutes {placeholders}", () => {
    expect(t("providers.installed.summary", "en", { models: 3, capabilities: 5 })).toBe(
      "3 models · 5 capabilities",
    );
    expect(t("images.engine.agents_use", "pt-BR", { engine: "Codex" })).toBe(
      "Os agentes usam Codex.",
    );
  });

  it("leaves unknown placeholders untouched and handles numeric 0", () => {
    expect(t("images.engine.agents_use", "en", { other: "x" })).toBe("Agents use {engine}.");
    const key = "__test_zero__";
    translations.en[key] = "{count} items";
    try {
      expect(t(key, "en", { count: 0 })).toBe("0 items");
    } finally {
      delete translations.en[key];
    }
  });

  it("keeps placeholder names in sync across locales", () => {
    for (const [key, enValue] of Object.entries(translations.en)) {
      const expected = placeholders(enValue);
      for (const locale of locales.slice(1)) {
        expect(placeholders(translations[locale][key] ?? ""), `${key} / ${locale}`).toEqual(
          expected,
        );
      }
    }
  });

  it("has no empty translations", () => {
    for (const locale of locales) {
      for (const [key, value] of Object.entries(translations[locale])) {
        expect(value.trim().length, `${key} / ${locale}`).toBeGreaterThan(0);
      }
    }
  });
});

describe("locale validation", () => {
  it("accepts only supported locales", () => {
    for (const locale of locales) expect(isLocale(locale)).toBe(true);
    for (const bad of ["fr", "", 123, null, undefined, {}, "pt-BR ", "EN"]) {
      expect(isLocale(bad)).toBe(false);
    }
  });

  it("normalizes arbitrary persisted values to a supported locale", () => {
    expect(normalizeLocale("pt-BR")).toBe("pt-BR");
    expect(normalizeLocale("fr")).toBe("en");
    expect(normalizeLocale(123)).toBe("en");
    expect(normalizeLocale(null)).toBe("en");
  });
});
