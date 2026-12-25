import type { Locale } from "./types";

export type PricingCurrencyCode = "USD" | "EUR" | "GBP" | "JPY" | "KRW" | "CNY";
export type PaymentChannel = "paddle" | "alipay";
export type PassDurationDays = 30 | 90 | 365;

export interface PassOption {
  days: PassDurationDays;
  price: string;
  perMonth?: string;
  savingsPercent?: number;
  featured?: boolean;
}

export interface CurrencyPricingConfig {
  code: PricingCurrencyCode;
  symbol: string;
  channel: PaymentChannel;
  regionLabel: Record<Locale, string>;
  taxInclusive: true;
  passes: readonly [PassOption, PassOption, PassOption];
}

export const PRICING_BY_CURRENCY: Record<PricingCurrencyCode, CurrencyPricingConfig> = {
  USD: {
    code: "USD",
    symbol: "$",
    channel: "paddle",
    regionLabel: {
      en: "US / Global",
      zh: "美国 / 全球默认",
      ja: "米国 / グローバル",
      ko: "미국 / 글로벌",
    },
    taxInclusive: true,
    passes: [
      { days: 30, price: "$2.99" },
      { days: 90, price: "$6.99", savingsPercent: 22 },
      { days: 365, price: "$18.99", perMonth: "$1.58", savingsPercent: 47, featured: true },
    ],
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    channel: "paddle",
    regionLabel: {
      en: "Europe (EUR)",
      zh: "欧洲（欧元区）",
      ja: "欧州（ユーロ圏）",
      ko: "유럽 (유로존)",
    },
    taxInclusive: true,
    passes: [
      { days: 30, price: "€2.99" },
      { days: 90, price: "€6.99", savingsPercent: 22 },
      { days: 365, price: "€18.99", perMonth: "€1.58", savingsPercent: 47, featured: true },
    ],
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    channel: "paddle",
    regionLabel: {
      en: "United Kingdom",
      zh: "英国",
      ja: "英国",
      ko: "영국",
    },
    taxInclusive: true,
    passes: [
      { days: 30, price: "£2.49" },
      { days: 90, price: "£5.99", savingsPercent: 20 },
      { days: 365, price: "£14.99", perMonth: "£1.25", savingsPercent: 50, featured: true },
    ],
  },
  JPY: {
    code: "JPY",
    symbol: "¥",
    channel: "paddle",
    regionLabel: {
      en: "Japan",
      zh: "日本",
      ja: "日本",
      ko: "일본",
    },
    taxInclusive: true,
    passes: [
      { days: 30, price: "¥480" },
      { days: 90, price: "¥980", savingsPercent: 32 },
      { days: 365, price: "¥2,480", perMonth: "¥207", savingsPercent: 57, featured: true },
    ],
  },
  KRW: {
    code: "KRW",
    symbol: "₩",
    channel: "paddle",
    regionLabel: {
      en: "South Korea",
      zh: "韩国",
      ja: "韓国",
      ko: "대한민국",
    },
    taxInclusive: true,
    passes: [
      { days: 30, price: "₩3,900" },
      { days: 90, price: "₩8,900", savingsPercent: 24 },
      { days: 365, price: "₩22,900", perMonth: "₩1,908", savingsPercent: 51, featured: true },
    ],
  },
  CNY: {
    code: "CNY",
    symbol: "¥",
    channel: "alipay",
    regionLabel: {
      en: "China Mainland",
      zh: "中国大陆（支付宝）",
      ja: "中国本土",
      ko: "중국 본토",
    },
    taxInclusive: true,
    passes: [
      { days: 30, price: "¥2.9" },
      { days: 90, price: "¥7.9", savingsPercent: 9 },
      { days: 365, price: "¥24.9", perMonth: "¥2.08", savingsPercent: 28, featured: true },
    ],
  },
};

export function getAvailableCurrencies(locale: Locale): readonly PricingCurrencyCode[] {
  if (locale === "zh") {
    return ["CNY", "USD", "EUR", "GBP", "JPY", "KRW"] as const;
  }
  return ["USD", "EUR", "GBP", "JPY", "KRW"] as const;
}

export function getDefaultCurrency(locale: Locale): PricingCurrencyCode {
  switch (locale) {
    case "zh":
      return "CNY";
    case "ja":
      return "JPY";
    case "ko":
      return "KRW";
    default:
      return "USD";
  }
}
