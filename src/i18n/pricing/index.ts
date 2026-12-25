import type { Locale } from "../types";
import { enPricing } from "./en";
import { jaPricing } from "./ja";
import { koPricing } from "./ko";
import type { PricingCopy } from "./types";
import { zhPricing } from "./zh";

export type { PricingCopy };

const PRICING_BY_LOCALE: Record<Locale, PricingCopy> = {
  en: enPricing,
  zh: zhPricing,
  ja: jaPricing,
  ko: koPricing,
};

export function getPricingCopy(locale: Locale): PricingCopy {
  return PRICING_BY_LOCALE[locale] ?? enPricing;
}
