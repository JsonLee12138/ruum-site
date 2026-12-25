import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { en } from "../src/i18n/en.ts";
import { ja } from "../src/i18n/ja.ts";
import { ko } from "../src/i18n/ko.ts";
import { enLegal } from "../src/i18n/legal/en.ts";
import { jaLegal } from "../src/i18n/legal/ja.ts";
import { koLegal } from "../src/i18n/legal/ko.ts";
import { zhLegal } from "../src/i18n/legal/zh.ts";
import { enPricing } from "../src/i18n/pricing/en.ts";
import { jaPricing } from "../src/i18n/pricing/ja.ts";
import { koPricing } from "../src/i18n/pricing/ko.ts";
import { zhPricing } from "../src/i18n/pricing/zh.ts";
import { zh } from "../src/i18n/zh.ts";

const LOCALES = { en, zh, ja, ko };
const LEGAL_LOCALES = { en: enLegal, zh: zhLegal, ja: jaLegal, ko: koLegal };
const PRICING_LOCALES = { en: enPricing, zh: zhPricing, ja: jaPricing, ko: koPricing };

// Ordered longest-first so URLs/prefixes are stripped before shorter tokens.
const ALLOWED_LOWERCASE_RUUM_TOKENS = [
  "https://ruum-updates.jsonlee12138.com",
  "https://ruum-api.jsonlee12138.com/v1/sentry-tunnel",
  "https://ruum-api.jsonlee12138.com",
  "https://ruum.jsonlee12138.com",
  "https://github.com/JsonLee12138/ruum-site",
  "ruum-updates.jsonlee12138.com",
  "ruum-api.jsonlee12138.com",
  "ruum.jsonlee12138.com",
  "ruum-releases-api-v1",
  "ruum-server",
  "ruum-site",
  "ruum-theme",
  "ruum-locale",
  "~/.cache/ruum/ssh/",
  "~/.cache/ruum/ssh",
  "/Applications/ruum.app",
  "ruum ssh prod-eu-01 /var",
  "ruum ssh --check",
  "ruum mcp --read-only",
  "ruum mcp",
  "ruum config ai set",
  "ruum@",
];

const BANNED_EN_CLICHES = [
  /\bdelve\b/i,
  /\btapestry\b/i,
  /\bseamless(?:ly)?\b/i,
  /\brobust\b/i,
  /\bsynerg(?:y|ies|istic)\b/i,
  /\bflywheel\b/i,
  /\b10x\b/i,
  /\bgame[- ]chang(?:er|ing)\b/i,
  /\bmoreover\b/i,
  /\bfurthermore\b/i,
  /\bmove the needle\b/i,
  /\bdouble down\b/i,
  /\bunlock(?:s|ed|ing)?\b/i,
  /\becosystem\b/i,
  /\bleverag(?:e|es|ed|ing)\b/i,
];

function readRepoFile(relativePath) {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

function assertNonEmptyString(value, label) {
  assert.equal(typeof value, "string", `${label} must be a string`);
  assert.ok(value.trim().length > 0, `${label} must be non-empty`);
}

function collectStringLeaves(node, path, skipPaths, out = []) {
  if (skipPaths.has(path)) {
    return out;
  }
  if (typeof node === "string") {
    out.push({ path, value: node });
    return out;
  }
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i += 1) {
      collectStringLeaves(node[i], `${path}[${i}]`, skipPaths, out);
    }
    return out;
  }
  if (node && typeof node === "object") {
    for (const [key, val] of Object.entries(node)) {
      const nextPath = path ? `${path}.${key}` : key;
      collectStringLeaves(val, nextPath, skipPaths, out);
    }
  }
  return out;
}

function stripAllowedLowercaseTokens(text) {
  let sanitized = text.replace(/`[^`]+`/g, " ");
  for (const token of ALLOWED_LOWERCASE_RUUM_TOKENS) {
    sanitized = sanitized.replaceAll(token, " ");
  }
  return sanitized;
}

test("4-locale SEO contract fields are defined and non-empty", () => {
  for (const [locale, copy] of Object.entries(LOCALES)) {
    assertNonEmptyString(copy.meta.homeTitle, `${locale}.meta.homeTitle`);
    assertNonEmptyString(copy.meta.homeDescription, `${locale}.meta.homeDescription`);
    assertNonEmptyString(copy.meta.downloadTitle, `${locale}.meta.downloadTitle`);
    assertNonEmptyString(copy.meta.downloadDescription, `${locale}.meta.downloadDescription`);
    assertNonEmptyString(copy.meta.changelogTitle, `${locale}.meta.changelogTitle`);
    assertNonEmptyString(copy.meta.changelogDescription, `${locale}.meta.changelogDescription`);

    assertNonEmptyString(copy.meta.keywords, `${locale}.meta.keywords`);
    assert.ok(
      copy.meta.keywords.includes("Ruum"),
      `${locale}.meta.keywords must include capitalized "Ruum"`,
    );
    assert.ok(
      copy.meta.keywords.includes("ruum"),
      `${locale}.meta.keywords must include lowercase "ruum"`,
    );

    assertNonEmptyString(copy.meta.ogImageAlt, `${locale}.meta.ogImageAlt`);
    assertNonEmptyString(copy.meta.applicationSubCategory, `${locale}.meta.applicationSubCategory`);

    assert.ok(
      Array.isArray(copy.meta.alternateNames),
      `${locale}.meta.alternateNames must be an array`,
    );
    assert.ok(
      copy.meta.alternateNames.includes("ruum"),
      `${locale}.meta.alternateNames must include "ruum"`,
    );
    for (const [idx, altName] of copy.meta.alternateNames.entries()) {
      assertNonEmptyString(altName, `${locale}.meta.alternateNames[${idx}]`);
    }

    assert.ok(Array.isArray(copy.meta.featureList), `${locale}.meta.featureList must be an array`);
    assert.ok(
      copy.meta.featureList.length >= 4,
      `${locale}.meta.featureList must have at least 4 entries`,
    );
    for (const [idx, feature] of copy.meta.featureList.entries()) {
      assertNonEmptyString(feature, `${locale}.meta.featureList[${idx}]`);
    }

    assertNonEmptyString(copy.nav.pricing, `${locale}.nav.pricing`);
    assertNonEmptyString(copy.nav.logoAlt, `${locale}.nav.logoAlt`);
    assertNonEmptyString(copy.sandbox.screenshotAlt, `${locale}.sandbox.screenshotAlt`);
    assertNonEmptyString(copy.footer.logoAlt, `${locale}.footer.logoAlt`);
    assertNonEmptyString(copy.footer.morNotice, `${locale}.footer.morNotice`);
    assertNonEmptyString(copy.footer.groups.legal, `${locale}.footer.groups.legal`);
    assertNonEmptyString(copy.footer.links.pricing, `${locale}.footer.links.pricing`);
    assertNonEmptyString(copy.footer.links.terms, `${locale}.footer.links.terms`);
    assertNonEmptyString(copy.footer.links.privacy, `${locale}.footer.links.privacy`);
    assertNonEmptyString(
      copy.capabilities.aiMcp.footerSpec,
      `${locale}.capabilities.aiMcp.footerSpec`,
    );
    assertNonEmptyString(
      copy.capabilities.aiMcp.humanGatedBadge,
      `${locale}.capabilities.aiMcp.humanGatedBadge`,
    );
    for (const toolName of [
      "list_volumes",
      "scan_directory",
      "inspect_subtree",
      "find_reclaimable",
      "check_git_safety",
      "plan_removal",
      "trash_paths",
      "delete_permanently",
    ]) {
      const toolCopy = copy.capabilities.aiMcp.tools[toolName];
      assertNonEmptyString(toolCopy?.scope, `${locale}.capabilities.aiMcp.tools.${toolName}.scope`);
      assertNonEmptyString(toolCopy?.guard, `${locale}.capabilities.aiMcp.tools.${toolName}.guard`);
    }
    assertNonEmptyString(
      copy.capabilities.visual.categoryCountLabel,
      `${locale}.capabilities.visual.categoryCountLabel`,
    );
    assertNonEmptyString(
      copy.installBand.freeSummaryBadge,
      `${locale}.installBand.freeSummaryBadge`,
    );
    assertNonEmptyString(copy.installBand.freeSummaryBody, `${locale}.installBand.freeSummaryBody`);
    assertNonEmptyString(
      copy.installBand.cloudSummaryBadge,
      `${locale}.installBand.cloudSummaryBadge`,
    );
    assertNonEmptyString(
      copy.installBand.cloudSummaryBody,
      `${locale}.installBand.cloudSummaryBody`,
    );
    assertNonEmptyString(
      copy.installBand.pricingLinkLabel,
      `${locale}.installBand.pricingLinkLabel`,
    );
    assertNonEmptyString(copy.footer.links.refund, `${locale}.footer.links.refund`);
  }

  for (const [locale, legal] of Object.entries(LEGAL_LOCALES)) {
    for (const docKey of ["terms", "privacy", "refund"]) {
      assertNonEmptyString(legal[docKey].metaTitle, `${locale}.legal.${docKey}.metaTitle`);
      assertNonEmptyString(
        legal[docKey].metaDescription,
        `${locale}.legal.${docKey}.metaDescription`,
      );
      assertNonEmptyString(legal[docKey].title, `${locale}.legal.${docKey}.title`);
      assert.ok(
        legal[docKey].sections.length >= 4,
        `${locale}.legal.${docKey}.sections must have at least 4 entries`,
      );
    }
  }

  for (const [locale, pricing] of Object.entries(PRICING_LOCALES)) {
    assertNonEmptyString(pricing.meta.title, `${locale}.pricing.meta.title`);
    assertNonEmptyString(pricing.meta.description, `${locale}.pricing.meta.description`);
    assertNonEmptyString(pricing.hero.titleLine1, `${locale}.pricing.hero.titleLine1`);
    assert.ok(
      pricing.faq.items.length >= 4,
      `${locale}.pricing.faq.items must have at least 4 entries`,
    );
  }
});

test("4-locale prose enforces strict Ruum vs ruum casing invariant", () => {
  const skipPaths = new Set(["meta.keywords", "meta.alternateNames"]);

  for (const [locale, copy] of Object.entries(LOCALES)) {
    const leaves = collectStringLeaves(copy, "", skipPaths);
    assert.ok(leaves.length > 0, `${locale} must yield string entries`);

    for (const { path, value } of leaves) {
      const sanitized = stripAllowedLowercaseTokens(value);
      assert.equal(
        /\bruum\b/.test(sanitized),
        false,
        `Unexpected lowercase "ruum" in ${locale}.${path}: ${JSON.stringify(value)}`,
      );
    }
  }

  for (const [locale, legal] of Object.entries(LEGAL_LOCALES)) {
    const leaves = collectStringLeaves(legal, "", new Set());
    for (const { path, value } of leaves) {
      const sanitized = stripAllowedLowercaseTokens(value);
      assert.equal(
        /\bruum\b/.test(sanitized),
        false,
        `Unexpected lowercase "ruum" in ${locale}.legal.${path}: ${JSON.stringify(value)}`,
      );
    }
  }

  for (const [locale, pricing] of Object.entries(PRICING_LOCALES)) {
    const leaves = collectStringLeaves(pricing, "", new Set());
    for (const { path, value } of leaves) {
      const sanitized = stripAllowedLowercaseTokens(value);
      assert.equal(
        /\bruum\b/.test(sanitized),
        false,
        `Unexpected lowercase "ruum" in ${locale}.pricing.${path}: ${JSON.stringify(value)}`,
      );
    }
  }
});

test("English copy stays free of AI boilerplate and corporate clichés", () => {
  const buckets = [
    ["en", en],
    ["en.pricing", enPricing],
    ["en.legal", enLegal],
  ];

  for (const [label, obj] of buckets) {
    const leaves = collectStringLeaves(obj, "", new Set());
    for (const { path, value } of leaves) {
      for (const pattern of BANNED_EN_CLICHES) {
        assert.equal(
          pattern.test(value),
          false,
          `Banned cliché ${pattern} found in ${label}.${path}: ${JSON.stringify(value)}`,
        );
      }
    }
  }
});

test("Source invariants match Ruum branding, alt bindings, JSON-LD, and lazy screenshot", () => {
  const header = readRepoFile("src/components/Header.astro");
  assert.ok(header.includes(">Ruum<"), "Header.astro must render >Ruum<");
  assert.ok(
    header.includes("alt={copy.nav.logoAlt}"),
    "Header.astro must bind alt={copy.nav.logoAlt}",
  );
  assert.equal(header.includes(">ruum<"), false, "Header.astro must not contain >ruum<");
  assert.equal(
    header.includes('alt="ruum logo"'),
    false,
    'Header.astro must not hardcode alt="ruum logo"',
  );

  const footer = readRepoFile("src/components/Footer.astro");
  assert.ok(
    footer.includes("alt={copy.footer.logoAlt}"),
    "Footer.astro must bind alt={copy.footer.logoAlt}",
  );
  assert.equal(
    footer.includes('alt="ruum mark"'),
    false,
    'Footer.astro must not hardcode alt="ruum mark"',
  );
  assert.ok(footer.includes("localePath(locale, 'pricing')"), "Footer must link to pricing");
  assert.ok(footer.includes("localePath(locale, 'terms')"), "Footer must link to terms");
  assert.ok(footer.includes("localePath(locale, 'privacy')"), "Footer must link to privacy");
  assert.ok(footer.includes("localePath(locale, 'refund')"), "Footer must link to refund");

  const heroSandbox = readRepoFile("src/components/HeroSandbox.tsx");
  assert.ok(
    heroSandbox.includes("# Generated by Ruum"),
    "HeroSandbox.tsx must emit # Generated by Ruum in remote export script",
  );
  assert.equal(
    heroSandbox.includes("# Generated by ruum"),
    false,
    "HeroSandbox.tsx must not emit lowercase # Generated by ruum",
  );
  assert.ok(
    heroSandbox.includes("alt={copy.screenshotAlt}"),
    "HeroSandbox.tsx must bind alt={copy.screenshotAlt}",
  );
  assert.ok(heroSandbox.includes('loading="lazy"'), 'HeroSandbox.tsx must set loading="lazy"');
  assert.ok(
    heroSandbox.includes('displayMode === "screenshot" ? "bg-canvas" : "hidden"'),
    "HeroSandbox.tsx must keep screenshot mounted with hidden fallback class",
  );

  const ogSvg = readRepoFile("public/og-image.svg");
  assert.ok(ogSvg.includes(">Ruum<"), "public/og-image.svg must contain >Ruum<");
  assert.equal(ogSvg.includes(">ruum<"), false, "public/og-image.svg must not contain >ruum<");

  const baseLayout = readRepoFile("src/layouts/BaseLayout.astro");
  assert.ok(
    baseLayout.includes('<meta property="og:site_name" content="Ruum" />'),
    'BaseLayout.astro must set og:site_name to "Ruum"',
  );
  assert.ok(
    baseLayout.includes("'@graph': [websiteJsonLd, softwareJsonLd]") &&
      baseLayout.includes("'@type': 'WebSite'") &&
      baseLayout.includes("'@type': 'SoftwareApplication'"),
    "BaseLayout.astro must emit JSON-LD @graph with WebSite and SoftwareApplication",
  );
  assert.ok(
    baseLayout.includes("'@type': 'AggregateOffer'"),
    "BaseLayout.astro must include AggregateOffer for Ruum Cloud Pro Pass",
  );
  assert.ok(
    baseLayout.includes('<meta name="keywords" content={copy.meta.keywords} />'),
    "BaseLayout.astro must bind copy.meta.keywords",
  );
  assert.ok(
    baseLayout.includes('<meta property="og:image:alt" content={copy.meta.ogImageAlt} />') &&
      baseLayout.includes('<meta name="twitter:image:alt" content={copy.meta.ogImageAlt} />'),
    "BaseLayout.astro must bind copy.meta.ogImageAlt for OG and Twitter cards",
  );
  assert.ok(
    baseLayout.includes("skipAutoLocaleRedirect"),
    "BaseLayout.astro must skip auto-locale redirect on English compliance/pricing routes",
  );
  assert.ok(
    baseLayout.includes("paddle/i"),
    "BaseLayout.astro must exempt Paddle user agents from locale auto-redirect",
  );

  const mcpShowcase = readRepoFile("src/components/McpShowcase.tsx");
  assert.equal(
    mcpShowcase.includes("Headless stdio MCP · zero GUI startup"),
    false,
    "McpShowcase.tsx must not hardcode footer spec in English",
  );
  assert.equal(
    mcpShowcase.includes("Human-gated"),
    false,
    "McpShowcase.tsx must not hardcode Human-gated badge in English",
  );

  const landingPage = readRepoFile("src/components/LandingPage.astro");
  assert.equal(
    landingPage.includes(">10 categories<"),
    false,
    "LandingPage.astro must not hardcode >10 categories<",
  );
});

function resolveBuiltClientDir() {
  if (existsSync(new URL("../dist/client/index.html", import.meta.url))) {
    return "dist/client";
  }
  if (existsSync(new URL("../dist/index.html", import.meta.url))) {
    return "dist";
  }
  return null;
}

test("Built dist/ outputs include llms.txt, JSON-LD @graph, localized metadata, and SSR screenshot", () => {
  const builtDir = resolveBuiltClientDir();
  if (!builtDir) {
    return;
  }

  const llmsPath = new URL(`../${builtDir}/llms.txt`, import.meta.url);
  assert.equal(existsSync(llmsPath), true, `${builtDir}/llms.txt must exist`);
  const llmsTxt = readFileSync(llmsPath, "utf8");
  assert.ok(llmsTxt.startsWith("# Ruum"), `${builtDir}/llms.txt must start with # Ruum`);
  assert.ok(llmsTxt.includes("/pricing/"), `${builtDir}/llms.txt must list /pricing/`);
  assert.ok(llmsTxt.includes("/terms/"), `${builtDir}/llms.txt must list /terms/`);
  assert.ok(llmsTxt.includes("/privacy/"), `${builtDir}/llms.txt must list /privacy/`);
  assert.ok(llmsTxt.includes("/refund/"), `${builtDir}/llms.txt must list /refund/`);

  const builtPages = [
    { file: `${builtDir}/index.html`, copy: en },
    { file: `${builtDir}/zh/index.html`, copy: zh },
    { file: `${builtDir}/ja/index.html`, copy: ja },
    { file: `${builtDir}/ko/index.html`, copy: ko },
    { file: `${builtDir}/download/index.html`, copy: en },
    { file: `${builtDir}/zh/download/index.html`, copy: zh },
    { file: `${builtDir}/changelog/index.html`, copy: en },
    { file: `${builtDir}/pricing/index.html`, copy: en },
    { file: `${builtDir}/zh/pricing/index.html`, copy: zh },
    { file: `${builtDir}/ja/pricing/index.html`, copy: ja },
    { file: `${builtDir}/ko/pricing/index.html`, copy: ko },
    { file: `${builtDir}/terms/index.html`, copy: en },
    { file: `${builtDir}/privacy/index.html`, copy: en },
    { file: `${builtDir}/refund/index.html`, copy: en },
  ];

  for (const { file, copy } of builtPages) {
    const html = readRepoFile(file);
    assert.ok(html.includes('"@type":"WebSite"'), `${file} must include WebSite JSON-LD`);
    assert.ok(
      html.includes('"@type":"SoftwareApplication"'),
      `${file} must include SoftwareApplication JSON-LD`,
    );
    assert.ok(html.includes('"name":"Ruum"'), `${file} must include "name":"Ruum" in JSON-LD`);
    assert.ok(
      html.includes('<meta property="og:site_name" content="Ruum"'),
      `${file} must set og:site_name content="Ruum"`,
    );
    assert.ok(html.includes(copy.meta.keywords), `${file} must include localized meta.keywords`);
    assert.equal(html.includes("ko-fi.com"), false, `${file} must not contain ko-fi.com`);
    assert.equal(
      html.includes("wechat-reward.jpg"),
      false,
      `${file} must not contain wechat-reward.jpg`,
    );
  }

  const builtHomePages = [
    { file: `${builtDir}/index.html`, copy: en },
    { file: `${builtDir}/zh/index.html`, copy: zh },
    { file: `${builtDir}/ja/index.html`, copy: ja },
    { file: `${builtDir}/ko/index.html`, copy: ko },
  ];

  for (const { file, copy } of builtHomePages) {
    const html = readRepoFile(file);
    assert.ok(
      html.includes(`<img src="/screenshot.png" alt="${copy.sandbox.screenshotAlt}"`),
      `${file} must include SSR <img src="/screenshot.png" with localized screenshotAlt`,
    );
    assert.ok(
      html.includes('<span class="text-[16px] font-bold tracking-[-0.02em]">Ruum</span>'),
      `${file} must include >Ruum< in the header`,
    );
  }

  // Verify all 16 new Paddle compliance & pricing routes exist and carry required disclosures
  for (const prefix of ["", "zh/", "ja/", "ko/"]) {
    for (const slug of ["pricing", "terms", "privacy", "refund"]) {
      const htmlPath = `${builtDir}/${prefix}${slug}/index.html`;
      assert.equal(
        existsSync(new URL(`../${htmlPath}`, import.meta.url)),
        true,
        `${htmlPath} must exist`,
      );
      const html = readRepoFile(htmlPath);
      assert.ok(html.includes("Paddle.com"), `${htmlPath} must mention Paddle.com`);
      assert.ok(
        html.includes("Merchant of Record"),
        `${htmlPath} must disclose Merchant of Record`,
      );
    }

    const termsHtml = readRepoFile(`${builtDir}/${prefix}terms/index.html`);
    assert.ok(
      termsHtml.includes("https://www.paddle.com/legal/terms"),
      `${prefix}terms must link to Paddle Buyer Terms`,
    );

    const privacyHtml = readRepoFile(`${builtDir}/${prefix}privacy/index.html`);
    assert.ok(
      privacyHtml.includes("https://www.paddle.com/legal/privacy"),
      `${prefix}privacy must link to Paddle Privacy Policy`,
    );
    assert.ok(
      privacyHtml.includes("sentry-tunnel"),
      `${prefix}privacy must disclose sentry-tunnel telemetry`,
    );

    const refundHtml = readRepoFile(`${builtDir}/${prefix}refund/index.html`);
    assert.ok(refundHtml.includes("14"), `${prefix}refund must specify 14-day refund window`);

    const pricingHtml = readRepoFile(`${builtDir}/${prefix}pricing/index.html`);
    assert.equal(
      /coming soon/i.test(pricingHtml),
      false,
      `${prefix}pricing must not contain vague "coming soon" placeholder`,
    );

    assert.equal(
      pricingHtml.includes('role="tablist"'),
      false,
      `${prefix}pricing must not render a manual currency switcher`,
    );
    assert.ok(pricingHtml.includes("$2.99"), `${prefix}pricing must default to $2.99`);
    assert.ok(pricingHtml.includes("$6.99"), `${prefix}pricing must default to $6.99`);
    assert.ok(pricingHtml.includes("$18.99"), `${prefix}pricing must default to $18.99`);

    if (prefix !== "zh/") {
      assert.equal(
        pricingHtml.includes("Alipay"),
        false,
        `${prefix}pricing must not mention Alipay`,
      );
      assert.equal(pricingHtml.includes("CNY"), false, `${prefix}pricing must not expose CNY`);
      assert.equal(
        pricingHtml.includes("支付宝"),
        false,
        `${prefix}pricing must not mention 支付宝`,
      );
    }
  }
});
