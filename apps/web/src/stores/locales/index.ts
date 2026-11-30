import type { Locale, TranslationData } from "../locale";
import { automationsMoreEn } from "./automations-more-en";
import { automationsMoreEs } from "./automations-more-es";
import { automationsMorePtBR } from "./automations-more-pt-br";
import { en } from "./en";
import { es } from "./es";
import { extraEn } from "./extra-en";
import { extraEs } from "./extra-es";
import { extraPtBR } from "./extra-pt-br";
import { pages1En } from "./pages1-en";
import { pages1Es } from "./pages1-es";
import { pages1PtBR } from "./pages1-pt-br";
import { pages2En } from "./pages2-en";
import { pages2Es } from "./pages2-es";
import { pages2PtBR } from "./pages2-pt-br";
import { pages3En } from "./pages3-en";
import { pages3Es } from "./pages3-es";
import { pages3PtBR } from "./pages3-pt-br";
import { pages4En } from "./pages4-en";
import { pages4Es } from "./pages4-es";
import { pages4PtBR } from "./pages4-pt-br";
import { ptBR } from "./pt-br";
import { uiEn } from "./ui-en";
import { uiEs } from "./ui-es";
import { uiPtBR } from "./ui-pt-br";

const merge = (...parts: TranslationData[]): TranslationData => Object.assign({}, ...parts);

/** All translations, keyed by locale. English is the source language. */
export const translations: Record<Locale, TranslationData> = {
  en: merge(en, extraEn, uiEn, pages1En, pages2En, pages3En, pages4En, automationsMoreEn),
  "pt-BR": merge(
    ptBR,
    extraPtBR,
    uiPtBR,
    pages1PtBR,
    pages2PtBR,
    pages3PtBR,
    pages4PtBR,
    automationsMorePtBR,
  ),
  es: merge(es, extraEs, uiEs, pages1Es, pages2Es, pages3Es, pages4Es, automationsMoreEs),
};

/** English keys, used to check that every locale stays in sync. */
export const sourceKeys = Object.keys(translations.en);

export { en, es, ptBR };
