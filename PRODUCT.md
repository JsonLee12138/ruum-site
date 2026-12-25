# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary — AI-era developers (macOS, Linux, Windows):** Engineers running local coding agents (Claude Code, Codex, Cursor, OpenCode, etc.), Docker/OrbStack, package stores, and parallel Git worktrees whose drives fill up unexpectedly and who need to see what is safe to reclaim without risking uncommitted code or container databases.
- **Secondary — DevOps, SRE, and server operators:** Engineers diagnosing disk pressure on remote Linux/SSH hosts and remote Docker daemons who require zero-sudo inspection and auditable, host-verified cleanup steps.

## Product Purpose

`ruum-site` (`https://ruum.jsonlee12138.com`) is the official product, pricing, download, release, and compliance site for **Ruum** — an open-source (`GPL-3.0-only`), cross-platform disk space analyzer and AI disk cleanup tool built in Rust with GPUI (`https://github.com/JsonLee12138/Ruum`).

The core desktop app, CLI (`ruum`), 8-tool stdio MCP server, BYOK Direct API (OpenAI / Anthropic / Gemini), and local CLI / ACP integrations remain free forever under `GPL-3.0-only`. An optional hosted **Ruum Cloud AI** gateway is offered separately as fixed-duration, non-renewing Passes (30 / 90 / 365 days), with international orders and taxes processed by **Paddle.com** as Merchant of Record.

## Positioning

- **Allocation-era realism:** Execution got cheap, so developer drives fill up faster with caches, worktrees, and Docker layers. Human judgment is the bottleneck — Ruum makes storage legible, asks AI to draft proposals, and pauses before anything is deleted.
- **Native Rust + GPUI treemap with dual visual encoding:** Proportional tile area maps to real allocated disk blocks (plus Windows NTFS MFT direct read, hardlink inode deduplication, memoized root widening, and `Cmd/Ctrl+F` inline search), while category color and diagonal hatching distinguish active data from safely reclaimable targets.
- **Native package-manager cleanup & tool-home protection:** Prefers native `pnpm`, `uv`, `npm`, `pip`, `go`, and `bun` cache cleanup commands while protecting tool-home directories (`PNPM_HOME`, `~/.cargo`, `~/.bun`).
- **Docker Space Explorer with core-level volume lock:** Inspects Images, Containers, Build Cache (splitting unique vs. image-shared bytes), and Local Volumes across local and SSH daemons while keeping Local Volumes strictly `Protected · Read-only`.
- **Zero-sudo remote SSH streaming and export-only cleanup:** Uploads a checksum-verified static musl scanner (`~/.cache/ruum/ssh/`) and streams bounded records without holding the tree in remote RAM. Remote GUI sessions stay export-only and generate preview-first delete scripts guarded by `HostIdentity` (`hostname` + `/etc/machine-id`).
- **O(1) AI Watchdog + 8-tool headless stdio MCP server:** Monitors free space via zero-walk `statvfs` checks and connects AI agents (`ruum mcp` / `ruum mcp --read-only`), while all mutating operations fail closed without explicit human confirmation + OS native authentication.

## Operating Context

- Current site surfaces (7 routes mirrored across `/`, `/zh/`, `/ja/`, `/ko/` = 28 static pages):
  - `/` — Landing & 4-workspace interactive sandbox
  - `/pricing/` — Transparent Open Source `$0` vs. optional Ruum Cloud Pro Pass (one-time, tax-inclusive; displays a single auto-detected region via Cloudflare edge IP + system timezone with China Mainland VPN-aware CNY, falling back to `USD` when no region can be detected)
  - `/download/` — OS-detected Download & Verification Center
  - `/changelog/` — Release History synced from `JsonLee12138/Ruum`
  - `/terms/` — Terms of Service (incl. Paddle.com Merchant of Record disclosure)
  - `/privacy/` — Privacy Policy (Local-first, Ruum Cloud minimal data, redacted Sentry telemetry via `ruum-api.jsonlee12138.com/v1/sentry-tunnel`, Paddle privacy, Cloudflare Workers logs)
  - `/refund/` — 14-day Refund Policy aligned with Paddle Buyer Terms
- Release artifacts and changelog entries sync from `JsonLee12138/Ruum` at build time via `scripts/sync-releases.mjs` into `src/data/releases.json` and refresh via the Cloudflare Worker endpoint `/api/releases.json` (`src/pages/api/releases.json.ts`) and client cache (`src/lib/releases-client.ts`).

## Capabilities and Constraints

- **Hybrid Astro + Cloudflare Workers architecture:** Static prerendered pages (`output: "static"`) served alongside a cached dynamic `/api/releases.json` Worker route (`@astrojs/cloudflare`, `wrangler.jsonc`).
- **Strict 4-locale parity:** Every surface, route, metadata block, `hreflang` link, and interactive control stays synchronized across `en` (default, unprefixed), `zh`, `ja`, and `ko`.
- **Legal & billing compliance:** English `/pricing/`, `/terms/`, `/privacy/`, and `/refund/` skip browser-language auto-redirect so compliance reviewers and direct links always land on English. Operator legal name (`LEGAL_OPERATOR_NAME`) and support email (`LEGAL_CONTACT_EMAIL`) live centrally in `src/i18n/legal/constants.ts`. Donation/tip surfaces are intentionally absent from the site.
- **Licensing & distribution:** The `Ruum` application is `GPL-3.0-only`; the `ruum-site` repository is MIT-licensed (`LICENSE`).
- **Brand casing rule:** Product prose uses capitalized **`Ruum`**; lowercase **`ruum`** is reserved strictly for CLI commands, paths, bundle IDs, domains, and repository/service identifiers (`ruum mcp`, `ruum ssh`, `/Applications/ruum.app`, `ruum-server`, `ruum-site`, `ruum.jsonlee12138.com`). Enforced automatically by `scripts/test-seo.mjs`.

## Evidence on Hand

- **Real desktop capture:** `public/screenshot.png` (unedited macOS desktop screenshot).
- **Brand & social graphics:** `public/ruum.svg`, `public/favicon.svg`, `public/og-image.png`, `public/og-image.svg`.
- **Verified release & changelog data:** `src/data/releases.json`.
- **Absences (do not fabricate):** No customer testimonials, user/company logos, third-party case studies, press coverage, formal cross-tool speed benchmarks, or Linux/Windows desktop screenshots.

## Product Principles

1. **Verifiable safety over vague reassurance** — Pair every cleanup capability with the concrete Rust, OS, or cryptographic boundary that makes it safe.
2. **Honest monetization without dark patterns** — Keep the core app and BYOK free, disclose FUP budget zones plainly, avoid auto-renewal traps, and state tax-inclusive pricing upfront.
3. **Show real mechanics, label simulations honestly** — Keep simulated sandbox data clearly marked and document actual telemetry/cloud data flows faithfully.
4. **Four-locale parity** — Maintain complete feature, legal, and copy alignment across `en`, `zh`, `ja`, and `ko`.
