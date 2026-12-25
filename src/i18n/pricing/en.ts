import type { PricingCopy } from "./types";

export const enPricing: PricingCopy = {
  meta: {
    title: "Pricing — Ruum & Optional Ruum Cloud AI Pass",
    description:
      "The Ruum desktop app, CLI, MCP server, and BYOK stay free under GPL-3.0-only. Optional one-time Ruum Cloud AI Passes start at $2.99 (tax-inclusive, no auto-renewal).",
  },
  hero: {
    eyebrow: "HONEST PRICING · NO AUTO-RENEWAL",
    titleLine1: "The app is $0 forever.",
    titleLine2: "Pay only for hosted AI.",
    subtitle:
      "There is a simple rule here. If you already have an API key or a local coding agent, you don't need to pay us a cent. Buy a one-time Pass only when you want zero-config hosted analysis on our Ruum Cloud gateway.",
    badges: [
      "No auto-renewal",
      "Tax-inclusive prices",
      "3 free Cloud trials",
      "14-day refund window",
    ],
  },
  currencySelector: {
    label: "Billing region & currency",
    paddleHint: "Checkout, invoicing, and VAT / Sales Tax / JCT handled by Paddle.com (MoR).",
    alipayHint: "",
    autoRegionHint:
      "Prices are shown in your detected region's tax-inclusive currency. Final billing currency is confirmed at checkout in Ruum.",
    taxInclusiveBadge: "Tax included",
  },
  freeCard: {
    badge: "FREE · GPL-3.0-ONLY",
    title: "Open Source Core",
    price: "$0",
    cadence: "Forever · No account required",
    description:
      "Everything you need to map drives, inspect Docker, audit SSH hosts, and run AI cleanup with your own keys or local tools.",
    highlights: [
      "Native GPUI treemap & Windows NTFS MFT direct read",
      "Docker Space Explorer with read-only Local Volume lock",
      "Zero-sudo remote SSH scan & HostIdentity-guarded scripts",
      "O(1) Watchdog daemon & 8-tool headless stdio MCP server",
      "BYOK Direct API (OpenAI, Anthropic, Gemini) & local CLI/ACP agents",
      "3 free Ruum Cloud AI trials per device to test before paying",
    ],
    cta: "Download Ruum Free",
  },
  proSection: {
    badge: "OPTIONAL ADD-ON · ONE-TIME PASS",
    title: "Ruum Cloud Pro Pass",
    subtitle:
      "No API keys, no provider juggling, no surprise subscription renewals. Fixed-duration Passes expire quietly; your local Ruum stays intact.",
    recommendedTag: "Best value",
    oneTimeTag: "One-time pass",
    savePrefix: "Save",
    perMonthSuffix: "/mo",
    passLabels: {
      30: "30-Day Pass",
      90: "90-Day Pass",
      365: "365-Day Pass",
    },
    passNotes: {
      30: "Good for one big cleanup sprint or trying hosted routing.",
      90: "Covers a full quarter of agent caches and Docker drift.",
      365: "Lowest cost per month for daily workstations all year.",
    },
    ctaLabel: "Get Started in Ruum",
    ctaSubnote:
      "Download Ruum → Settings › AI › Ruum Cloud to run 3 free trials, activate a Pass, or redeem a code.",
    deliveryTitle: "How activation works",
    deliverySteps: [
      "Install Ruum on macOS, Windows, or Linux.",
      "Open Settings › AI › Ruum Cloud — 3 free hosted runs are ready right away.",
      "Activate a 30 / 90 / 365-day Pass via Paddle checkout or enter a redemption code (RUUM-XXXX-XXXX-XXXX).",
    ],
  },
  comparison: {
    heading: "What stays free vs. what a Pass adds",
    featureCol: "Capability",
    freeCol: "Free / Open Source ($0)",
    proCol: "Ruum Cloud Pro Pass",
    rows: [
      {
        feature: "GPUI treemap & Explore search (Cmd/Ctrl+F)",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Docker Space Explorer + Local Volume lock",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Zero-sudo remote SSH & export scripts",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Native cache cleanup (pnpm/uv/npm/pip/go/bun)",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "O(1) Watchdog & 8-tool stdio MCP server",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "BYOK API (OpenAI / Anthropic / Gemini)",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Local CLI & ACP agents (Claude, Codex, Cursor…)",
        freeValue: "Included",
        proValue: "Included",
      },
      {
        feature: "Ruum Cloud AI hosted gateway (Auto routing)",
        freeValue: "3 free trials / device",
        proValue: "30 / 90 / 365 days",
      },
      {
        feature: "Model hosting & key management",
        freeValue: "You manage",
        proValue: "Managed by Ruum",
      },
      { feature: "Auto-renewal", freeValue: "None", proValue: "None (one-time)" },
    ],
  },
  morBox: {
    eyebrow: "MERCHANT OF RECORD · TAX-INCLUSIVE",
    title: "Checkout, invoices & global taxes are handled by Paddle.com.",
    body: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Every USD, EUR, GBP, JPY, and KRW price above is tax-inclusive (VAT, Sales Tax, or JCT included where applicable).",
    linksLabel: {
      terms: "Terms of Service",
      privacy: "Privacy Policy",
      refund: "Refund Policy (14 days)",
      paddleTerms: "Paddle Buyer Terms",
    },
  },
  fup: {
    eyebrow: 'NO "UNLIMITED AI" GIMMICKS',
    title: "Honest Fair Use Policy",
    body: "Hosted inference costs real money. Instead of pretending tokens are infinite — or quietly cutting quality behind your back — Ruum Cloud Pro publishes three clear budget zones inside Settings.",
    zones: [
      {
        label: "NORMAL",
        title: "Full Auto routing",
        detail:
          "Default daily and monthly capacity built for regular workstation and server cleanup analyses.",
      },
      {
        label: "LIGHT MODE",
        title: "Graceful step-down",
        detail:
          "If usage spikes unusually high, Ruum switches to lighter models so you can keep analyzing without extra bills.",
      },
      {
        label: "LIMIT REACHED",
        title: "Auto-resets next window",
        detail:
          "No surprise overage charges. Hosted runs pause until reset, while BYOK and local CLI stay usable anytime.",
      },
    ],
  },
  faq: {
    eyebrow: "STRAIGHT ANSWERS",
    title: "Questions worth asking before paying",
    items: [
      {
        question: "Why a one-time Pass instead of a subscription?",
        answer:
          "Because disk cleanup is bursty. Some months you reclaim 120 GiB after a Docker binge; other months your drive sits calm. Selling a fixed 30, 90, or 365-day Pass removes renewal anxiety and matches how people actually use the tool.",
      },
      {
        question: "I already pay for Claude Code, Codex, or an OpenAI key. Should I buy this?",
        answer:
          "Probably not. Plug your existing key or local CLI into Ruum for $0. The Pass exists for engineers who want one less API key to rotate and a pre-tuned hosted endpoint out of the box.",
      },
      {
        question: "What happens when my Pass expires?",
        answer:
          "Nothing gets charged and nothing gets locked away. Ruum continues scanning drives, cleaning caches natively, inspecting Docker, exporting SSH scripts, and running MCP and BYOK tools.",
      },
      {
        question: "Are taxes included, and can I get a refund?",
        answer:
          "Yes. All Paddle-supported prices (USD, EUR, GBP, JPY, KRW) are tax-inclusive. First-time Pass purchases are covered by our 14-day refund policy processed through Paddle.com.",
      },
      {
        question: "Is Ruum reading my private files when I use Cloud AI?",
        answer:
          "No. In default local mode nothing leaves your machine. When you trigger Ruum Cloud AI, only the minimal redacted directory summary needed for that cleanup proposal is sent — never file contents.",
      },
    ],
  },
};
