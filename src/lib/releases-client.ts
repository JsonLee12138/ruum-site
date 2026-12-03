import type {
  ChangelogEntry,
  NormalizedRelease,
  ReleaseAssetDownload,
  ReleasesPayload,
} from "./releases-core";

export type { ChangelogEntry, NormalizedRelease, ReleaseAssetDownload, ReleasesPayload };

const API_ENDPOINT = "/api/releases.json";
const CACHE_KEY = "ruum-releases-api-v1";
const CACHE_TTL_MS = 10 * 60 * 1000;

let inFlightRequest: Promise<ReleasesPayload | null> | null = null;

function readSessionCache(): ReleasesPayload | null {
  try {
    if (typeof sessionStorage === "undefined") return null;
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at?: unknown; data?: unknown };
    if (
      typeof parsed?.at === "number" &&
      Date.now() - parsed.at < CACHE_TTL_MS &&
      parsed.data &&
      typeof parsed.data === "object"
    ) {
      return parsed.data as ReleasesPayload;
    }
  } catch {
    // Ignore storage or JSON parse failures
  }
  return null;
}

function writeSessionCache(data: ReleasesPayload): void {
  try {
    if (typeof sessionStorage === "undefined") return;
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

async function fetchReleasesPayload(): Promise<ReleasesPayload | null> {
  if (typeof window === "undefined") return null;

  const cached = readSessionCache();
  if (cached) return cached;

  if (inFlightRequest) {
    return inFlightRequest;
  }

  inFlightRequest = (async () => {
    try {
      const res = await fetch(API_ENDPOINT, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return null;

      const data = (await res.json()) as ReleasesPayload | null;
      if (!data || typeof data !== "object") return null;

      writeSessionCache(data);
      return data;
    } catch {
      return null;
    } finally {
      inFlightRequest = null;
    }
  })();

  return inFlightRequest;
}

export async function refreshLatestReleases(fallback: ReleasesPayload): Promise<ReleasesPayload> {
  const live = await fetchReleasesPayload();
  if (!live) return fallback;

  return {
    ...fallback,
    ...live,
    stars:
      typeof live.stars === "number" && Number.isFinite(live.stars) ? live.stars : fallback.stars,
    stable: live.stable ?? fallback.stable,
    beta: live.beta ?? fallback.beta,
    changelog:
      Array.isArray(live.changelog) && live.changelog.length > 0
        ? live.changelog
        : fallback.changelog,
  };
}

export async function refreshHeaderMeta(fallback: {
  tag: string;
  stars: number;
}): Promise<{ tag: string; stars: number }> {
  const live = await fetchReleasesPayload();
  if (!live) return fallback;

  return {
    tag: live.stable?.tag || fallback.tag,
    stars:
      typeof live.stars === "number" && Number.isFinite(live.stars) ? live.stars : fallback.stars,
  };
}

export async function refreshLatestStableTag(
  _repo = "JsonLee12138/Ruum",
  fallbackTag = "",
): Promise<string> {
  const live = await fetchReleasesPayload();
  return live?.stable?.tag || fallbackTag;
}

export async function refreshLatestChangelog(
  fallback: ChangelogEntry[],
  _repo = "JsonLee12138/Ruum",
): Promise<{ entries: ChangelogEntry[]; live: boolean }> {
  const live = await fetchReleasesPayload();
  if (!live || !Array.isArray(live.changelog) || live.changelog.length === 0) {
    return { entries: fallback, live: false };
  }
  return { entries: live.changelog, live: true };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "—";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}
