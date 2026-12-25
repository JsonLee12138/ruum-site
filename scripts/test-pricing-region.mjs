import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  FALLBACK_CURRENCY,
  isAutomatedUserAgent,
  normalizeCountryCode,
  resolveCurrencyFromTimeZone,
  resolvePricingCurrency,
} from "../src/lib/pricing-region.ts";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      !/\.[a-z]+$/i.test(specifier) &&
      context.parentURL?.startsWith("file:")
    ) {
      const candidate = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(candidate))) {
        return nextResolve(candidate.href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const regionApi = await import("../src/pages/api/region.json.ts");

test("normalizeCountryCode normalizes valid ISO codes and rejects unknown markers", () => {
  assert.equal(normalizeCountryCode("cn"), "CN");
  assert.equal(normalizeCountryCode(" US "), "US");
  assert.equal(normalizeCountryCode("XX"), null);
  assert.equal(normalizeCountryCode("T1"), null);
  assert.equal(normalizeCountryCode(""), null);
  assert.equal(normalizeCountryCode(null), null);
  assert.equal(normalizeCountryCode(undefined), null);
  assert.equal(normalizeCountryCode("USA"), null);
  assert.equal(normalizeCountryCode(123), null);
});

test("resolvePricingCurrency prefers system timezone globally, falls back to IP country, then USD", () => {
  assert.equal(FALLBACK_CURRENCY, "USD");

  // Direct timezone helper returns currency immediately or null when disambiguation/fallback needed
  assert.equal(resolveCurrencyFromTimeZone("Asia/Shanghai", ["zh-CN", "en", "zh"]), "CNY");
  assert.equal(resolveCurrencyFromTimeZone("Asia/Shanghai", ["zh-HK", "en"]), null);
  assert.equal(resolveCurrencyFromTimeZone("Asia/Tokyo", ["en-US"]), "JPY");
  assert.equal(resolveCurrencyFromTimeZone("UTC", ["en-US"]), null);
  assert.equal(resolveCurrencyFromTimeZone(null, []), null);

  // Mapped timezone wins over conflicting IP (developers on VPNs / proxies)
  for (const ipCountry of ["CN", "HK", "TW", "US", "JP", "SG"]) {
    assert.equal(
      resolvePricingCurrency({
        ipCountry,
        timeZone: "Asia/Shanghai",
        languages: ["zh-CN", "en", "zh"],
      }),
      "CNY",
    );
  }
  assert.equal(
    resolvePricingCurrency({ ipCountry: "SG", timeZone: "Asia/Urumqi", languages: ["en-US"] }),
    "CNY",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "US", timeZone: "Asia/Tokyo", languages: ["en-US"] }),
    "JPY",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "GB", timeZone: "Asia/Tokyo", languages: ["ja-JP"] }),
    "JPY",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "US", timeZone: "Asia/Seoul", languages: ["ko-KR"] }),
    "KRW",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "US", timeZone: "Europe/London", languages: ["en-GB"] }),
    "GBP",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "US", timeZone: "Europe/Berlin", languages: ["de-DE"] }),
    "EUR",
  );
  assert.equal(
    resolvePricingCurrency({
      ipCountry: "GB",
      timeZone: "America/New_York",
      languages: ["en-US"],
    }),
    "USD",
  );

  // Traditional Chinese HK / TW / MO Windows disambiguation falls through to IP / USD
  assert.equal(
    resolvePricingCurrency({
      ipCountry: "HK",
      timeZone: "Asia/Shanghai",
      languages: ["zh-HK", "en"],
    }),
    "USD",
  );
  assert.equal(
    resolvePricingCurrency({
      ipCountry: "US",
      timeZone: "Asia/Shanghai",
      languages: ["zh-TW"],
    }),
    "USD",
  );
  assert.equal(
    resolvePricingCurrency({
      ipCountry: null,
      timeZone: "Asia/Shanghai",
      languages: ["zh-MO"],
    }),
    "USD",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "HK", timeZone: "Asia/Hong_Kong", languages: ["zh-CN"] }),
    "USD",
  );

  // Unmapped / UTC / missing timezone falls back to IP country
  assert.equal(
    resolvePricingCurrency({ ipCountry: "CN", timeZone: "UTC", languages: ["en-US"] }),
    "CNY",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "GB", timeZone: "UTC", languages: ["en-GB"] }),
    "GBP",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "DE", timeZone: "UTC", languages: ["de-DE"] }),
    "EUR",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "JP", timeZone: null, languages: ["en-US"] }),
    "JPY",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "KR", timeZone: "Etc/GMT", languages: ["en-US"] }),
    "KRW",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "CH", timeZone: "Europe/Zurich", languages: ["de-CH"] }),
    "USD",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "SG", timeZone: "Asia/Singapore", languages: ["en-SG"] }),
    "USD",
  );
  assert.equal(
    resolvePricingCurrency({ ipCountry: "AU", timeZone: "Australia/Sydney", languages: ["en-AU"] }),
    "USD",
  );

  // Neither timezone nor IP resolves -> USD fallback
  assert.equal(
    resolvePricingCurrency({ ipCountry: null, timeZone: "UTC", languages: ["en-US"] }),
    "USD",
  );
  assert.equal(resolvePricingCurrency({ ipCountry: null, timeZone: null, languages: [] }), "USD");
  assert.equal(
    resolvePricingCurrency({ ipCountry: "XX", timeZone: "Etc/GMT", languages: ["en-US"] }),
    "USD",
  );
});

test("isAutomatedUserAgent identifies crawlers, Paddle reviewers, and webdriver", () => {
  assert.equal(
    isAutomatedUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"),
    false,
  );
  assert.equal(isAutomatedUserAgent("PaddleBot/1.0"), true);
  assert.equal(isAutomatedUserAgent("Mozilla/5.0 (compatible; Googlebot/2.1)"), true);
  assert.equal(isAutomatedUserAgent("Mozilla/5.0", true), true);
});

test("/api/region.json GET reads cf.country, falls back to CF-IPCountry, and disables caching", async () => {
  assert.equal(regionApi.prerender, false);

  const cfReq = new Request("https://ruum.example.com/api/region.json");
  Object.defineProperty(cfReq, "cf", { value: { country: "jp" } });
  const cfRes = await regionApi.GET({ request: cfReq });
  assert.equal(cfRes.status, 200);
  assert.equal(cfRes.headers.get("Cache-Control"), "private, no-store");
  assert.equal(cfRes.headers.get("Vary"), "CF-IPCountry");
  assert.deepEqual(await cfRes.json(), { country: "JP" });

  const headerReq = new Request("https://ruum.example.com/api/region.json", {
    headers: { "CF-IPCountry": "DE" },
  });
  const headerRes = await regionApi.GET({ request: headerReq });
  assert.deepEqual(await headerRes.json(), { country: "DE" });

  for (const unknown of ["XX", "T1"]) {
    const unknownReq = new Request("https://ruum.example.com/api/region.json", {
      headers: { "CF-IPCountry": unknown },
    });
    const unknownRes = await regionApi.GET({ request: unknownReq });
    assert.deepEqual(await unknownRes.json(), { country: null });
  }

  const emptyReq = new Request("https://ruum.example.com/api/region.json");
  const emptyRes = await regionApi.GET({ request: emptyReq });
  assert.deepEqual(await emptyRes.json(), { country: null });
});
