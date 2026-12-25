import type { APIRoute } from "astro";
import releasesData from "../data/releases.json";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || "https://ruum.jsonlee12138.com").replace(/\/$/, "");
  const latestVersion = releasesData.stable?.tag ?? "v0.2.10";

  const body = `# Ruum

> Open-source (GPL-3.0-only) cross-platform disk space analyzer and AI disk cleanup tool built in Rust with GPUI. Core desktop app, CLI (\`ruum\`), MCP server, and BYOK are free forever; optional hosted Ruum Cloud AI Passes are billed separately. Latest stable release: ${latestVersion}.

Ruum helps developers, SREs, and workstation users see what fills local drives, Docker storage, and remote SSH servers in a proportional treemap, clean developer caches natively, and review AI proposals behind hard human approval gates.

## Supported Platforms

- **macOS** (Apple Silicon \`aarch64\` & Intel \`x86_64\`): Native GPUI desktop app (\`/Applications/ruum.app\`) and CLI (\`.dmg\`, \`.pkg\`, \`.zip\`, Homebrew).
- **Windows** (\`x64\` & \`ARM64\`): Native desktop app and CLI (\`.msi\`, \`.exe\`, \`.zip\`), with Administrator NTFS Master File Table (MFT) direct read for fast full-drive scans such as \`C:\\\`.
- **Linux** (\`x86_64\` & \`aarch64\`): Wayland / X11 + Vulkan desktop GUI (\`.deb\`, \`.AppImage\`, \`.tar.gz\`) plus headless \`--cli-only\` server CLI.

## Core Capabilities

- **GPUI Treemap, Inline Search & Native Cache Cleanup**: Tile area maps to real allocated disk blocks with hardlink inode deduplication and memoized root widening. Supports inline Explore search (\`Cmd/Ctrl+F\` with CJK IME) and native package-manager cleanup (\`pnpm\`, \`uv\`, \`npm\`, \`pip\`, \`go\`, \`bun\`) while protecting tool-home directories (\`PNPM_HOME\`, \`~/.cargo\`, \`~/.bun\`).
- **O(1) AI Watchdog, Ruum Cloud AI, BYOK & 8-Tool Stdio MCP Server**: Background daemon (\`launchd\`, \`systemd --user\`, or zero-UAC Windows Run key) monitors free space via zero-walk \`statvfs\` checks. Works with Ruum Cloud AI (3 free trials per device), BYOK Direct API (OpenAI, Anthropic, Gemini), and local CLI / ACP agents (Claude Code, Codex, Gemini, Cursor, Copilot, OpenCode, Kimi, Qwen, Pi, Custom). Exposes 8 typed tools over stdio JSON-RPC (\`ruum mcp\` or audit-only \`ruum mcp --read-only\`):
  - Read-only / planning tools: \`list_volumes\`, \`scan_directory\`, \`inspect_subtree\`, \`find_reclaimable\`, \`check_git_safety\`, \`plan_removal\`
  - Human-gated mutating tools: \`trash_paths\` (GUI Confirm Cleanup checkbox required), \`delete_permanently\` (GUI approval + OS native Touch ID / auth required)
- **Docker Space Explorer & Local Volume Lock**: Inspects Images, Containers, Build Cache (splitting unique vs. image-shared bytes), and Local Volumes across local Docker Desktop / OrbStack and remote SSH \`dockerd\`. Local Volumes are locked \`Protected · Read-only\` at the core level and are never pruned by Ruum.
- **Zero-Sudo Remote SSH Streaming**: \`ruum ssh <host> <path>\` (and headless \`ruum ssh --check\`) detects remote OS/arch, uploads a checksum-verified static musl scanner to \`~/.cache/ruum/ssh/\`, and streams bounded records over a single compressed SSH pipe without storing the tree in remote RAM. Remote GUI sessions stay strictly export-only and generate preview-first cleanup scripts guarded by \`HostIdentity\` (\`hostname\` + \`/etc/machine-id\`).

## Pricing & Billing Summary

- **Free / Open Source ($0, GPL-3.0-only)**: Full local desktop app, CLI, Docker Explorer, SSH export, Watchdog, 8-tool MCP server, BYOK Direct API, local CLI/ACP agents, plus 3 free Ruum Cloud AI trials per device.
- **Optional Ruum Cloud Pro Pass (one-time, no auto-renewal, tax-inclusive via Paddle.com MoR)**:
  - USD: 30d \`$2.99\` / 90d \`$6.99\` / 365d \`$18.99\`
  - EUR: 30d \`€2.99\` / 90d \`€6.99\` / 365d \`€18.99\`
  - GBP: 30d \`£2.49\` / 90d \`£5.99\` / 365d \`£14.99\`
  - JPY: 30d \`¥480\` / 90d \`¥980\` / 365d \`¥2,480\`
  - KRW: 30d \`₩3,900\` / 90d \`₩8,900\` / 365d \`₩22,900\`

## Safety Guardrails

- **OS & Mount-Point Refusal**: Unconditionally blocks filesystem roots, home directories, \`/usr\`, \`/etc\`, \`/nix/store\`, Homebrew prefixes, and Windows system trees.
- **Cloud-Safe & Snapshot-Aware**: Never triggers iCloud Drive or Dropbox hydration downloads; excludes Time Machine local snapshots.
- **Hook-Free Git Safety Checks**: Inspects dirty working trees, stashes, and unpushed commits with hooks, \`fsmonitor\`, and custom filters disabled.
- **Trash-First & Fail-Closed AI Gates**: Defaults to moving items to OS Trash; permanent deletions and mutating MCP calls fail closed without explicit desktop confirmation and OS native authentication.
- **Verified Supply Chain**: Every release ships Ed25519 manifests, \`SHA256SUMS\`, and Sigstore build provenance (\`gh attestation verify\`).

## Canonical Links

- Home (English): ${origin}/
- Pricing: ${origin}/pricing/
- Download & Verification: ${origin}/download/
- Changelog: ${origin}/changelog/
- Terms of Service: ${origin}/terms/
- Privacy Policy: ${origin}/privacy/
- Refund Policy: ${origin}/refund/
- Chinese (简体中文): ${origin}/zh/
- Japanese (日本語): ${origin}/ja/
- Korean (한국어): ${origin}/ko/
- GitHub Repository & Releases: https://github.com/JsonLee12138/Ruum
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
