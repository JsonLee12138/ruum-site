import { useEffect, useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import type { Locale } from "../i18n/types";
import { PRICING_BY_CURRENCY, type PricingCurrencyCode } from "../i18n/pricing-data";
import type { PricingCopy } from "../i18n/pricing";
import {
  FALLBACK_CURRENCY,
  isAutomatedUserAgent,
  normalizeCountryCode,
  resolveCurrencyFromTimeZone,
  resolvePricingCurrency,
} from "../lib/pricing-region";

interface PricingTiersProps {
  locale: Locale;
  copy: PricingCopy;
  downloadHref: string;
}

const REGION_CACHE_KEY = "ruum-region-country-v1";
const REGION_FETCH_TIMEOUT_MS = 2000;

function readBrowserTimeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}

function readBrowserLanguages(): readonly string[] {
  if (typeof navigator === "undefined") {
    return [];
  }
  if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
    return navigator.languages;
  }
  return navigator.language ? [navigator.language] : [];
}

function readCachedCountry(): { hit: boolean; country: string | null } {
  try {
    const raw = window.sessionStorage.getItem(REGION_CACHE_KEY);
    if (!raw) {
      return { hit: false, country: null };
    }
    const parsed = JSON.parse(raw) as { country?: unknown } | null;
    if (parsed && typeof parsed === "object" && "country" in parsed) {
      return { hit: true, country: normalizeCountryCode(parsed.country) };
    }
  } catch {
    // Ignore storage access or parse errors
  }
  return { hit: false, country: null };
}

function writeCachedCountry(country: string | null): void {
  try {
    window.sessionStorage.setItem(REGION_CACHE_KEY, JSON.stringify({ country }));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export default function PricingTiers({ locale, copy, downloadHref }: PricingTiersProps) {
  const [currency, setCurrency] = useState<PricingCurrencyCode>(FALLBACK_CURRENCY);

  useEffect(() => {
    if (isAutomatedUserAgent(navigator.userAgent, navigator.webdriver)) {
      return;
    }

    const timeZone = readBrowserTimeZone();
    const languages = readBrowserLanguages();
    const tzCurrency = resolveCurrencyFromTimeZone(timeZone, languages);

    if (tzCurrency !== null) {
      setCurrency(tzCurrency);
      return;
    }

    const cached = readCachedCountry();

    if (cached.hit) {
      setCurrency(resolvePricingCurrency({ ipCountry: cached.country, timeZone, languages }));
      return;
    }

    let mounted = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REGION_FETCH_TIMEOUT_MS);

    fetch("/api/region.json", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Region endpoint returned ${response.status}`);
        }
        const payload = (await response.json()) as { country?: unknown } | null;
        return normalizeCountryCode(payload?.country);
      })
      .then((country) => {
        writeCachedCountry(country);
        if (mounted) {
          setCurrency(resolvePricingCurrency({ ipCountry: country, timeZone, languages }));
        }
      })
      .catch(() => {
        if (mounted) {
          setCurrency(resolvePricingCurrency({ ipCountry: null, timeZone, languages }));
        }
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      mounted = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const activeConfig = PRICING_BY_CURRENCY[currency];
  const regionNote =
    activeConfig.channel === "alipay"
      ? copy.currencySelector.alipayHint || copy.currencySelector.autoRegionHint
      : copy.currencySelector.paddleHint;

  return (
    <div className="space-y-8">
      {/* Main Free + Pro Pass Grid */}
      <div className="grid gap-6 lg:grid-cols-[0.88fr_1.42fr] lg:items-stretch">
        {/* Free / Open Source */}
        <article className="slab p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="badge-mono">{copy.freeCard.badge}</span>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-ink m-0">
                {copy.freeCard.title}
              </h2>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[38px] font-bold tracking-[-0.03em] text-ink tabular-nums">
                  {`${activeConfig.symbol}0`}
                </span>
                <span className="text-[12.5px] font-mono text-ink-muted">
                  {copy.freeCard.cadence}
                </span>
              </div>
            </div>

            <p className="text-[14px] leading-relaxed text-ink-secondary m-0">
              {copy.freeCard.description}
            </p>

            <ul className="m-0 list-none p-0 space-y-2.5 pt-2 border-t border-hairline text-[13.5px] text-ink-secondary">
              {copy.freeCard.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-amber mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a href={downloadHref} className="btn-secondary w-full py-2.5 text-[13.5px] no-underline">
            <span>{copy.freeCard.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </article>

        {/* Ruum Cloud Pro Passes */}
        <article className="slab border-strong p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-mono text-amber">{copy.proSection.badge}</span>
                <span className="badge-mono">{copy.currencySelector.taxInclusiveBadge}</span>
                <span className="badge-mono">{`${activeConfig.regionLabel[locale]} · ${activeConfig.code}`}</span>
              </div>
              <h2 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-ink m-0">
                {copy.proSection.title}
              </h2>
              <p className="text-[14px] leading-relaxed text-ink-secondary m-0">
                {copy.proSection.subtitle}
              </p>
            </div>

            {/* 3 Pass Duration Cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              {activeConfig.passes.map((pass) => {
                const isFeatured = Boolean(pass.featured);
                return (
                  <div
                    key={pass.days}
                    className={`rounded-[2px] border p-4 flex flex-col justify-between gap-3 ${
                      isFeatured ? "border-amber bg-amber-soft/50" : "border-hairline bg-canvas/70"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-1.5 min-h-[20px]">
                        <span className="font-mono text-[11.5px] font-semibold text-ink">
                          {copy.proSection.passLabels[pass.days]}
                        </span>
                        {isFeatured && (
                          <span className="inline-flex items-center gap-1 rounded-[1px] bg-amber-fill px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-on whitespace-nowrap">
                            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                            {copy.proSection.recommendedTag}
                          </span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <div className="font-mono text-[26px] font-bold tracking-[-0.02em] text-ink tabular-nums">
                          {pass.price}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                          <span>{copy.proSection.oneTimeTag}</span>
                          {pass.savingsPercent && (
                            <span className="rounded-[1px] bg-surface border border-hairline px-1 py-[1px] text-amber font-semibold">
                              {copy.proSection.savePrefix} {pass.savingsPercent}%
                            </span>
                          )}
                        </div>
                        {pass.perMonth && (
                          <div className="font-mono text-[11.5px] font-medium text-ink-secondary tabular-nums pt-0.5">
                            ≈ {pass.perMonth}
                            {copy.proSection.perMonthSuffix}
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-[12px] leading-relaxed text-ink-secondary m-0">
                      {copy.proSection.passNotes[pass.days]}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Activation steps */}
            <div className="rounded-[2px] border border-hairline bg-inset/50 p-4 space-y-2.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {copy.proSection.deliveryTitle}
              </div>
              <ol className="m-0 list-none p-0 space-y-1.5 text-[13px] text-ink-secondary">
                {copy.proSection.deliverySteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-amber tabular-nums pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-2">
            <a href={downloadHref} className="btn-primary w-full py-2.5 text-[13.5px] no-underline">
              <span>{copy.proSection.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="font-mono text-[11px] leading-relaxed text-ink-muted m-0 text-center">
              {copy.proSection.ctaSubnote}
            </p>
            <p className="text-[11.5px] leading-relaxed text-ink-muted m-0 text-center">
              {regionNote}
              {regionNote !== copy.currencySelector.autoRegionHint
                ? ` ${copy.currencySelector.autoRegionHint}`
                : ""}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
