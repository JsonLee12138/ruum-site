import type { PricingCurrencyCode } from "../i18n/pricing-data";

export const FALLBACK_CURRENCY: PricingCurrencyCode = "USD";

export interface RegionDetectionInput {
  ipCountry?: string | null;
  timeZone?: string | null;
  languages?: readonly string[] | null;
}

const UNKNOWN_COUNTRY_CODES = new Set(["XX", "T1"]);
const GBP_COUNTRIES = new Set(["GB", "GG", "JE", "IM"]);
const EUR_COUNTRIES = new Set([
  "AT",
  "BE",
  "CY",
  "DE",
  "EE",
  "ES",
  "FI",
  "FR",
  "GR",
  "HR",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MT",
  "NL",
  "PT",
  "SI",
  "SK",
  "AD",
  "MC",
  "SM",
  "VA",
]);

const CHINA_MAINLAND_TIMEZONES = new Set([
  "Asia/Shanghai",
  "Asia/Chongqing",
  "Asia/Chungking",
  "Asia/Harbin",
  "Asia/Urumqi",
  "Asia/Kashgar",
  "PRC",
]);

const JAPAN_TIMEZONES = new Set(["Asia/Tokyo", "Japan"]);
const KOREA_TIMEZONES = new Set(["Asia/Seoul", "ROK"]);
const UK_TIMEZONES = new Set([
  "Europe/London",
  "Europe/Belfast",
  "Europe/Guernsey",
  "Europe/Jersey",
  "Europe/Isle_of_Man",
  "GB",
  "GB-Eire",
]);

const EUR_TIMEZONES = new Set([
  "Europe/Amsterdam",
  "Europe/Athens",
  "Europe/Berlin",
  "Europe/Bratislava",
  "Europe/Brussels",
  "Europe/Busingen",
  "Europe/Dublin",
  "Europe/Helsinki",
  "Europe/Lisbon",
  "Europe/Ljubljana",
  "Europe/Luxembourg",
  "Europe/Madrid",
  "Europe/Malta",
  "Europe/Paris",
  "Europe/Riga",
  "Europe/Rome",
  "Europe/Tallinn",
  "Europe/Vienna",
  "Europe/Vilnius",
  "Europe/Zagreb",
  "Europe/Andorra",
  "Europe/Monaco",
  "Europe/San_Marino",
  "Europe/Vatican",
  "Asia/Nicosia",
  "Europe/Nicosia",
  "Atlantic/Azores",
  "Atlantic/Canary",
  "Atlantic/Madeira",
  "Europe/Mariehamn",
  "Eire",
  "Portugal",
]);

const US_TIMEZONES = new Set([
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Anchorage",
  "Pacific/Honolulu",
  "America/Phoenix",
  "America/Detroit",
  "America/Boise",
  "America/Juneau",
  "America/Sitka",
  "America/Metlakatla",
  "America/Yakutat",
  "America/Nome",
  "America/Adak",
]);

const US_TIMEZONE_PREFIXES = [
  "America/Indiana/",
  "America/Kentucky/",
  "America/North_Dakota/",
  "US/",
];

const AUTOMATED_UA_PATTERN =
  /bot|crawl|spider|slurp|bingpreview|mediapartners|lighthouse|headlesschrome|paddle/i;

export function normalizeCountryCode(raw: unknown): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  const code = raw.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code) || UNKNOWN_COUNTRY_CODES.has(code)) {
    return null;
  }
  return code;
}

export function isChinaMainlandTimeZone(timeZone: string | null | undefined): boolean {
  if (typeof timeZone !== "string") {
    return false;
  }
  return CHINA_MAINLAND_TIMEZONES.has(timeZone.trim());
}

export function isHkTwMoLanguage(languages: readonly string[] | null | undefined): boolean {
  if (!Array.isArray(languages)) {
    return false;
  }
  for (const raw of languages) {
    if (typeof raw !== "string") {
      continue;
    }
    const tag = raw.trim().toLowerCase().replaceAll("_", "-");
    if (
      tag === "zh-hk" ||
      tag === "zh-tw" ||
      tag === "zh-mo" ||
      tag === "zh-hant" ||
      tag.startsWith("zh-hk-") ||
      tag.startsWith("zh-tw-") ||
      tag.startsWith("zh-mo-") ||
      tag.startsWith("zh-hant-")
    ) {
      return true;
    }
    if (
      tag === "zh-cn" ||
      tag === "zh-hans" ||
      tag.startsWith("zh-cn-") ||
      tag.startsWith("zh-hans-")
    ) {
      return false;
    }
  }
  return false;
}

export function mapCountryToCurrency(
  country: string | null | undefined,
): PricingCurrencyCode | null {
  const code = normalizeCountryCode(country);
  if (!code) {
    return null;
  }
  if (code === "CN") {
    return "CNY";
  }
  if (code === "JP") {
    return "JPY";
  }
  if (code === "KR") {
    return "KRW";
  }
  if (GBP_COUNTRIES.has(code)) {
    return "GBP";
  }
  if (EUR_COUNTRIES.has(code)) {
    return "EUR";
  }
  return "USD";
}

export function mapTimeZoneToCurrency(
  timeZone: string | null | undefined,
): PricingCurrencyCode | null {
  const tz = typeof timeZone === "string" ? timeZone.trim() : "";
  if (!tz) {
    return null;
  }
  if (CHINA_MAINLAND_TIMEZONES.has(tz)) {
    return "CNY";
  }
  if (JAPAN_TIMEZONES.has(tz)) {
    return "JPY";
  }
  if (KOREA_TIMEZONES.has(tz)) {
    return "KRW";
  }
  if (UK_TIMEZONES.has(tz)) {
    return "GBP";
  }
  if (EUR_TIMEZONES.has(tz)) {
    return "EUR";
  }
  if (US_TIMEZONES.has(tz) || US_TIMEZONE_PREFIXES.some((prefix) => tz.startsWith(prefix))) {
    return "USD";
  }
  return null;
}

export function isAutomatedUserAgent(
  userAgent: string | null | undefined,
  webdriver?: boolean,
): boolean {
  return webdriver === true || AUTOMATED_UA_PATTERN.test(userAgent || "");
}

export function resolveCurrencyFromTimeZone(
  timeZone?: string | null,
  languages?: readonly string[] | null,
): PricingCurrencyCode | null {
  const tzCurrency = mapTimeZoneToCurrency(timeZone);
  if (tzCurrency === null) {
    return null;
  }
  // Avoid misclassifying Traditional Chinese Windows HK/TW/MO users whose OS maps UTC+8 to Asia/Shanghai.
  if (tzCurrency === "CNY" && isHkTwMoLanguage(languages)) {
    return null;
  }
  return tzCurrency;
}

export function resolvePricingCurrency(input: RegionDetectionInput): PricingCurrencyCode {
  // Prefer system timezone globally so developers on VPNs see their local currency.
  const tzCurrency = resolveCurrencyFromTimeZone(input.timeZone, input.languages);
  if (tzCurrency !== null) {
    return tzCurrency;
  }

  // Fall back to Cloudflare edge IP country when timezone is unmapped (e.g. UTC, SG, CH).
  const ipCurrency = mapCountryToCurrency(input.ipCountry);
  if (ipCurrency !== null) {
    return ipCurrency;
  }

  return FALLBACK_CURRENCY;
}
