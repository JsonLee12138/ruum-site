import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_COUNTRY,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_OPERATOR_NAME,
  LEGAL_OPERATOR_TYPE,
  PADDLE_BUYER_TERMS_URL,
  PADDLE_PRIVACY_URL,
  RUUM_REPO_URL,
  RUUM_SENTRY_TUNNEL_URL,
  RUUM_SITE_REPO_URL,
  RUUM_UPDATES_ORIGIN,
  SITE_ORIGIN,
} from "./constants.ts";
import type { LegalDictionary } from "./types";

export const enLegal: LegalDictionary = {
  terms: {
    metaTitle: "Terms of Service — Ruum",
    metaDescription:
      "Terms of Service for Ruum and optional Ruum Cloud AI Passes, including Paddle.com Merchant of Record disclosures, fair use rules, and safety disclaimers.",
    eyebrow: "LEGAL · TERMS OF SERVICE",
    title: "Terms of Service",
    summary:
      "Plain-language terms for the open-source Ruum app, optional Ruum Cloud AI Passes, and purchases processed through Paddle.com.",
    effectiveLabel: "Effective Date / Last Updated",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "On this page",
    facts: [
      { label: "Operator", value: `${LEGAL_OPERATOR_NAME} (${LEGAL_OPERATOR_TYPE})` },
      { label: "Product", value: "Ruum", href: SITE_ORIGIN },
      { label: "Country", value: LEGAL_COUNTRY },
      { label: "Contact", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "Merchant of Record Disclosure",
      body: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Purchases are also governed by the Paddle Buyer Terms.",
      links: [{ label: "Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
    },
    sections: [
      {
        id: "operator",
        heading: "1. Operator & Scope",
        paragraphs: [
          `Ruum (${SITE_ORIGIN}) is operated by ${LEGAL_OPERATOR_NAME}, an ${LEGAL_OPERATOR_TYPE} based in ${LEGAL_COUNTRY}. You can reach us regarding these Terms or the service at ${LEGAL_CONTACT_EMAIL}.`,
          "By downloading Ruum, accessing this website, or purchasing an optional Ruum Cloud AI Pass, you agree to these Terms.",
        ],
      },
      {
        id: "open-source-boundary",
        heading: "2. Open-Source App vs. Paid Ruum Cloud AI",
        paragraphs: [
          "The Ruum desktop app and CLI are free and open-source software released under GPL-3.0-only. You may use all local disk analysis, Docker inspection, zero-sudo remote SSH export, Watchdog monitoring, the 8-tool stdio MCP server, and your own API keys (BYOK) or local CLI/ACP agents at zero cost under GPL-3.0-only.",
          "The optional Ruum Cloud AI service — operated through the hosted ruum-server gateway and entitlement verification backend — is a separate paid add-on covered by these Terms. The source code for this website (ruum-site) is licensed under MIT.",
        ],
        links: [
          { label: "Ruum Source (GPL-3.0-only)", href: RUUM_REPO_URL, external: true },
          { label: "ruum-site Source (MIT)", href: RUUM_SITE_REPO_URL, external: true },
        ],
      },
      {
        id: "paddle-mor",
        heading: "3. Orders, Billing & Merchant of Record",
        paragraphs: [
          "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. Purchases are also governed by the Paddle Buyer Terms.",
          "Checkout, payment processing, VAT/Sales Tax/JCT calculation, invoicing, receipts, and refund handling for international orders are managed by Paddle.com. Listed prices for Paddle-supported currencies (USD, EUR, GBP, JPY, KRW) are tax-inclusive.",
        ],
        links: [{ label: "Read Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
      },
      {
        id: "passes-and-cancellation",
        heading: "4. One-Time Passes, Renewals & Cancellation",
        paragraphs: [
          "Ruum Cloud Pro Passes are currently sold as one-time fixed-duration passes (30, 90, or 365 days). They do not auto-renew. When a Pass expires, your card is not charged again and every local feature of Ruum — plus BYOK and local CLI/ACP agents — keeps working.",
          "If we offer recurring subscriptions in the future, the billing cycle, renewal terms, and price-change notice will be clearly displayed before checkout. Recurring subscriptions can be cancelled at any time through the Paddle Customer Portal (linked in your receipt email) or by emailing us, with access continuing until the end of the paid period.",
        ],
      },
      {
        id: "fair-use",
        heading: "5. Fair Use Policy (FUP)",
        paragraphs: [
          "Ruum Cloud AI is built for personal workstation and developer disk-cleanup analysis. To keep the gateway reliable and prevent abuse without surprise overage charges, Passes operate with daily and monthly usage budgets (Normal, Light Mode, and Limit Reached) that reset automatically.",
          "You agree not to:",
        ],
        bullets: [
          "Send automated bulk traffic, scrape responses, or use Ruum Cloud AI as a general-purpose API proxy.",
          "Attempt to reverse-engineer, bypass proof-of-work checks, evade rate limits, or disrupt the ruum-server gateway.",
          "Resell, share, or redistribute Pass access, redemption codes, or device credentials.",
          "Use the service for any unlawful activity.",
        ],
      },
      {
        id: "disk-safety",
        heading: "6. Disk-Cleanup Safety & Liability Disclaimer",
        paragraphs: [
          "Ruum enforces safety guardrails in Rust: non-destructive scanning, Trash-first defaults, unconditional refusal of operating-system and mount-point roots, a core-level read-only lock on Docker Local Volumes, export-only remote SSH scripts guarded by HostIdentity checks, and explicit human confirmation (plus OS native authentication for permanent deletion and mutating MCP calls).",
          "Even with these guardrails, deleting files or caches is irreversible once emptied from Trash or permanently removed. Always back up important data before confirming cleanup actions.",
          'The software and Ruum Cloud AI are provided "AS IS" and "AS AVAILABLE" without warranties of any kind. To the maximum extent permitted by applicable law, the operator is not liable for indirect, incidental, consequential damages, or data loss arising from use of the software or service.',
        ],
      },
      {
        id: "ip-and-changes",
        heading: "7. Intellectual Property, Updates & Contact",
        paragraphs: [
          "Open-source code rights remain governed by their respective licenses (GPL-3.0-only for Ruum, MIT for ruum-site). The Ruum name, visual assets, and hosted cloud gateway operations remain the property of the operator.",
          "We may update these Terms when the product or legal requirements change. Material updates will be reflected by updating the Effective Date at the top of this page.",
          `Questions about these Terms or your account? Email ${LEGAL_CONTACT_EMAIL}.`,
        ],
      },
    ],
    relatedLinksHeading: "Related Policies & Pricing",
  },
  privacy: {
    metaTitle: "Privacy Policy — Ruum",
    metaDescription:
      "How Ruum handles local disk data, optional Ruum Cloud AI requests, redacted crash telemetry, Paddle payment processing, and website storage.",
    eyebrow: "LEGAL · PRIVACY POLICY",
    title: "Privacy Policy",
    summary:
      "Ruum is local-first by default. This page documents exactly what stays on your machine, what optional cloud features send, and what rights you have.",
    effectiveLabel: "Effective Date / Last Updated",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "On this page",
    facts: [
      { label: "Data Controller", value: `${LEGAL_OPERATOR_NAME} (${LEGAL_COUNTRY})` },
      { label: "Default Mode", value: "Local-first (no file uploads)" },
      { label: "Payments", value: "Paddle.com (MoR)", href: PADDLE_PRIVACY_URL },
      { label: "Privacy Email", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "Zero Payment Card Storage",
      body: "We never see, collect, or store your full credit card number, CVV, or banking credentials. International checkout, billing address, and tax details are processed directly by Paddle.com under the Paddle Privacy Policy.",
      links: [{ label: "Paddle Privacy Policy", href: PADDLE_PRIVACY_URL, external: true }],
    },
    sections: [
      {
        id: "local-first",
        heading: "1. Local-First Commitment",
        paragraphs: [
          "In default local mode, all disk scan results, directory trees, file names, SSH credentials, and cleanup records stay strictly on your device. They are never uploaded to our servers.",
          "If you configure BYOK Direct API keys or local CLI/ACP agents, your prompts go straight from your machine to the provider or tool you chose, governed by their privacy policy.",
        ],
      },
      {
        id: "cloud-ai",
        heading: "2. Optional Ruum Cloud AI Data",
        paragraphs: [
          "Data is sent to the hosted ruum-server gateway only when you explicitly enable Ruum Cloud AI and run an action:",
        ],
        bullets: [
          "Device registration & anti-abuse: Ed25519 device public key, domain-separated local SHA-256 hardware and OS anchor hashes (hw_anchor_hash and os_anchor_hash; we strictly do not collect MAC addresses), proof-of-work anti-replay state, 15-minute short-lived JWTs, rate-limit counters, and minimal audit logs.",
          "Cloud AI inference requests: only when you trigger a hosted analysis, Ruum sends the minimal redacted directory-structure summary needed to answer that request to the Ruum Cloud AI gateway and its upstream model provider. We do not use your requests to train our own models; upstream retention follows the respective model provider's API policy.",
          "Entitlement & redemption verification: order or Pass ID, entitlement status, expiration timestamp, tier, and purchase email (when provided). Redemption codes are stored as HMAC-SHA256 hashes, not plaintext.",
        ],
      },
      {
        id: "telemetry-and-updates",
        heading: "3. Redacted Diagnostics & Update Checks",
        paragraphs: [
          `Official Ruum release builds include optional, privacy-redacted Sentry error telemetry routed through our own tunnel (${RUUM_SENTRY_TUNNEL_URL}). It runs with default PII disabled (send_default_pii set to false), scrubs local file paths and credentials before leaving your device, and filters expected errors such as cancelled runs and HTTP 401/402 responses. It is used solely to diagnose crashes and AI output parse failures. Self-built binaries without a DSN send zero telemetry.`,
          `Update checks contact ${RUUM_UPDATES_ORIGIN} to fetch signed release manifests and platform installers. Standard HTTP connection metadata (such as IP address and client version) is processed transiently to deliver updates and protect the edge endpoint.`,
        ],
      },
      {
        id: "paddle-payments",
        heading: "4. Payment Data Handled by Paddle",
        paragraphs: [
          "We do not collect, touch, or store card numbers, CVVs, or bank account credentials. All international orders, billing addresses, tax calculations, and receipts are processed by Paddle.com as Merchant of Record.",
          "Our backend receives only non-sensitive webhook metadata (transaction ID, status, product/Pass duration, and buyer email) to provision your entitlement, handle renewals or refunds, and answer support requests.",
        ],
        links: [{ label: "Read Paddle Privacy Policy", href: PADDLE_PRIVACY_URL, external: true }],
      },
      {
        id: "website-data",
        heading: "5. Website Logs, Storage & Cookies",
        paragraphs: [
          `This website (${SITE_ORIGIN}) runs on Cloudflare Workers with static assets and a cached releases endpoint. Hosting may record standard security and operational logs (IP address, request timestamp, and User-Agent).`,
          "We do not use third-party cross-site advertising or analytics tracking cookies. In your browser, the site uses only local storage for your theme (ruum-theme) and language choice (ruum-locale), plus session storage (ruum-releases-api-v1) to cache release metadata for 60 seconds. Pages also preconnect to font CDNs (cdn.jsdelivr.net and fontsapi.zeoseven.com).",
        ],
      },
      {
        id: "retention-and-rights",
        heading: "6. Retention & Your Rights (GDPR / CCPA)",
        paragraphs: [
          "We keep cloud data only as long as needed to operate the service and meet legal obligations:",
        ],
        bullets: [
          "Rate-limit and minimal operational audit logs: typically 30 to 90 days.",
          "Inactive device registrations and expired PoW records: pruned periodically or upon deletion request.",
          "Order and entitlement records: retained as required for tax, accounting, refund, and dispute compliance.",
        ],
      },
      {
        id: "contact-privacy",
        heading: "7. Exercising Your Rights",
        paragraphs: [
          "Depending on your jurisdiction (including the EU/UK under GDPR and California under CCPA), you may request access to, correction of, or deletion of personal data we hold about you, or object to certain processing.",
          `To submit a request, email ${LEGAL_CONTACT_EMAIL}. We respond within 30 days after verifying ownership of the relevant email or device record.`,
        ],
      },
    ],
    relatedLinksHeading: "Related Policies & Pricing",
  },
  refund: {
    metaTitle: "Refund Policy — Ruum",
    metaDescription:
      "14-day refund policy for Ruum Cloud Pro Passes processed by Paddle.com, including how to request a refund and expected return timelines.",
    eyebrow: "LEGAL · REFUND POLICY",
    title: "Refund Policy",
    summary:
      "Try Ruum Cloud with 3 free runs before spending anything. If you buy a Pass and it isn't right for you, you have a 14-day refund window.",
    effectiveLabel: "Effective Date / Last Updated",
    effectiveDate: LEGAL_EFFECTIVE_DATE,
    tocTitle: "On this page",
    facts: [
      { label: "Refund Window", value: "14 days from purchase" },
      { label: "Merchant of Record", value: "Paddle.com", href: PADDLE_BUYER_TERMS_URL },
      { label: "Typical Timeline", value: "3–5 business days (card) / up to 10" },
      { label: "Support Email", value: LEGAL_CONTACT_EMAIL, href: `mailto:${LEGAL_CONTACT_EMAIL}` },
    ],
    callout: {
      title: "Aligned with Paddle Buyer Terms",
      body: "For all orders processed by Paddle.com, Paddle acts as Merchant of Record and handles payment returns and refunds in accordance with the Paddle Buyer Terms and mandatory local consumer laws (including EU/UK 14-day withdrawal rights).",
      links: [{ label: "Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
    },
    sections: [
      {
        id: "eligibility",
        heading: "1. 14-Day Refund Window",
        paragraphs: [
          "You may request a refund within 14 calendar days of your initial Ruum Cloud Pro Pass purchase (30-day, 90-day, or 365-day Pass) or first recurring subscription payment if offered in the future.",
          "Before purchasing, every device also receives 3 free Ruum Cloud AI analyses so you can verify how it behaves on your own machine. Free and open-source local features, BYOK, and local CLI/ACP agents cost nothing and do not require payment.",
        ],
      },
      {
        id: "how-to-request",
        heading: "2. How to Request a Refund",
        paragraphs: ["You can request a refund through either channel below:"],
        bullets: [
          "Self-service via Paddle: open your Paddle order receipt email and use the Customer Portal / support link to submit a refund request directly.",
          `Email support: write to ${LEGAL_CONTACT_EMAIL} with your order/transaction ID and the email address used at checkout, and we will assist you in coordinating with Paddle.`,
        ],
      },
      {
        id: "timelines",
        heading: "3. Processing & Return Timelines",
        paragraphs: [
          "Once approved by Paddle, refunds are issued back to the original payment method. Credit and debit card refunds typically appear within 3 to 5 business days, though some issuing banks take up to 5 to 10 business days. PayPal refunds typically settle within 48 hours.",
        ],
      },
      {
        id: "cancellation",
        heading: "4. Non-Renewal & Cancellation Rules",
        paragraphs: [
          "Current Ruum Cloud Pro Passes are one-time purchases and do not auto-renew. Nothing further is charged when a Pass ends.",
          "If recurring subscriptions are introduced later, cancelling stops all future renewal charges. Payments within the 14-day window may be requested for refund under this policy; after 14 days, you keep access until the end of the current paid billing cycle.",
        ],
      },
      {
        id: "mor-alignment",
        heading: "5. Consistency with Paddle Buyer Terms",
        paragraphs: [
          "This Refund Policy operates alongside and does not limit any statutory consumer rights you have under local law. For orders placed through Paddle.com, Paddle retains final discretion as Merchant of Record for reviewing and processing refunds, chargebacks, and payment disputes under the Paddle Buyer Terms.",
          "Abusive or fraudulent refund requests (for example, repeated purchase-use-refund cycles) may be declined.",
        ],
        links: [{ label: "Read Paddle Buyer Terms", href: PADDLE_BUYER_TERMS_URL, external: true }],
      },
    ],
    relatedLinksHeading: "Related Policies & Pricing",
  },
};
