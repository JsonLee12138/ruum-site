import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_REPO,
  DEFAULT_WORKER_ORIGIN,
  fetchGitHubReleasesPayload,
} from "../src/lib/releases-core.ts";

const OUT_PATH = path.resolve(process.cwd(), "src/data/releases.json");
const STRICT =
  process.env.SYNC_RELEASES_STRICT === "1" ||
  process.env.SYNC_RELEASES_STRICT === "true" ||
  process.argv.includes("--strict");

function readFallbackStars() {
  if (!fs.existsSync(OUT_PATH)) return 8;
  try {
    const existing = JSON.parse(fs.readFileSync(OUT_PATH, "utf8"));
    return typeof existing?.stars === "number" ? existing.stars : 8;
  } catch {
    return 8;
  }
}

async function main() {
  try {
    const payload = await fetchGitHubReleasesPayload({
      repo: DEFAULT_REPO,
      workerOrigin: DEFAULT_WORKER_ORIGIN,
      token: process.env.GITHUB_TOKEN,
      fallbackStars: readFallbackStars(),
      userAgent: "ruum-site-sync/1.0",
    });

    fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
    fs.writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    console.log(
      `[sync-releases] Updated ${OUT_PATH} (stable: ${payload.stable?.tag ?? "none"}, beta: ${payload.beta?.tag ?? "none"}, changelog entries: ${payload.changelog.length})`,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!STRICT && fs.existsSync(OUT_PATH)) {
      console.warn(
        `[sync-releases] Network sync skipped (${message}); preserving existing ${OUT_PATH}`,
      );
      return;
    }
    if (STRICT) {
      console.error(`[sync-releases] Strict sync failed (${message}); aborting.`);
    }
    throw error;
  }
}

main().catch((err) => {
  console.error("[sync-releases] Fatal error:", err);
  process.exit(1);
});
