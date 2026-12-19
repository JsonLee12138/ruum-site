import type { APIRoute } from "astro";
import bundledReleases from "../../data/releases.json" with { type: "json" };
import {
  DEFAULT_REPO,
  DEFAULT_WORKER_ORIGIN,
  fetchGitHubReleasesPayload,
  type ReleasesPayload,
} from "../../lib/releases-core";

export const prerender = false;

const LIVE_CACHE_CONTROL = "public, max-age=60, s-maxage=300, stale-while-revalidate=60";
const FIRST_FAILURE_BACKOFF_SECONDS = 300;
const SECOND_FAILURE_BACKOFF_SECONDS = 3600;
const BACKOFF_STATE_TTL_SECONDS = 7200;
const BACKOFF_STATE_PATH = "/__internal/releases-backoff";

interface EdgeCache {
  match(request: Request | string): Promise<Response | undefined>;
  put(request: Request | string, response: Response): Promise<void>;
  delete?(request: Request | string): Promise<boolean>;
}

const fallbackPayload = bundledReleases as unknown as ReleasesPayload;

function getEdgeCache(): EdgeCache | null {
  if (typeof caches !== "undefined" && "default" in caches) {
    const candidate = (caches as unknown as { default?: EdgeCache }).default;
    if (candidate && typeof candidate.match === "function" && typeof candidate.put === "function") {
      return candidate;
    }
  }
  return null;
}

async function getGitHubToken(): Promise<string | undefined> {
  try {
    const workersModule: string = "cloudflare:workers";
    const mod = (await import(/* @vite-ignore */ workersModule)) as {
      env?: Record<string, unknown>;
    };
    const env = mod.env;
    if (typeof env?.GITHUB_TOKEN === "string" && env.GITHUB_TOKEN.trim().length > 0) {
      return env.GITHUB_TOKEN.trim();
    }
  } catch {
    // Expected in local Astro dev or Node test environments outside Cloudflare Workers
  }

  const nodeProcess = (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process;
  const envToken = nodeProcess?.env?.GITHUB_TOKEN;
  if (typeof envToken === "string") {
    const token = envToken.trim();
    return token.length > 0 ? token : undefined;
  }

  return undefined;
}

function jsonResponse(
  payload: ReleasesPayload,
  source: "live" | "fallback",
  cacheControl: string,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      "X-Releases-Source": source,
      ...extraHeaders,
    },
  });
}

async function readFailureCount(cache: EdgeCache | null, key: Request): Promise<number> {
  if (!cache) return 0;
  try {
    const matched = await cache.match(key);
    if (!matched) return 0;
    const data = (await matched.json()) as { failures?: unknown } | null;
    return typeof data?.failures === "number" && data.failures > 0 ? data.failures : 0;
  } catch {
    return 0;
  }
}

async function writeFailureCount(
  cache: EdgeCache | null,
  key: Request,
  failures: number,
): Promise<void> {
  if (!cache) return;
  try {
    await cache.put(
      key,
      new Response(JSON.stringify({ failures }), {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": `public, max-age=${BACKOFF_STATE_TTL_SECONDS}`,
        },
      }),
    );
  } catch {
    // Non-fatal: backoff state write failure must not fail the response
  }
}

async function clearFailureCount(cache: EdgeCache | null, key: Request): Promise<void> {
  if (!cache) return;
  try {
    if (typeof cache.delete === "function") {
      await cache.delete(key);
    } else {
      await cache.put(
        key,
        new Response(JSON.stringify({ failures: 0 }), {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=0",
          },
        }),
      );
    }
  } catch {
    // Non-fatal: backoff state clear failure must not fail the response
  }
}

export const GET: APIRoute = async ({ request }) => {
  const cache = getEdgeCache();
  const cacheKey = new Request(new URL("/api/releases.json", request.url).toString(), {
    method: "GET",
  });
  const backoffKey = new Request(new URL(BACKOFF_STATE_PATH, request.url).toString(), {
    method: "GET",
  });

  if (cache) {
    try {
      const cached = await cache.match(cacheKey);
      if (cached) {
        return cached;
      }
    } catch {
      // Proceed to origin fetch if cache read fails
    }
  }

  try {
    const token = await getGitHubToken();
    const payload = await fetchGitHubReleasesPayload({
      repo: fallbackPayload.repo || DEFAULT_REPO,
      workerOrigin: fallbackPayload.workerOrigin || DEFAULT_WORKER_ORIGIN,
      token,
      fallbackStars: fallbackPayload.stars,
      userAgent: "ruum-site-worker/1.0",
    });

    const response = jsonResponse(payload, "live", LIVE_CACHE_CONTROL);

    if (cache) {
      try {
        await cache.put(cacheKey, response.clone());
      } catch {
        // Non-fatal: cache write failure must not fail the response
      }
      await clearFailureCount(cache, backoffKey);
    }

    return response;
  } catch {
    const previousFailures = await readFailureCount(cache, backoffKey);
    const nextFailures = previousFailures >= 1 ? 2 : 1;
    const retrySeconds =
      nextFailures === 1 ? FIRST_FAILURE_BACKOFF_SECONDS : SECOND_FAILURE_BACKOFF_SECONDS;
    const fallbackCacheControl = `public, max-age=60, s-maxage=${retrySeconds}`;
    const response = jsonResponse(fallbackPayload, "fallback", fallbackCacheControl, {
      "X-Releases-Retry-After": String(retrySeconds),
    });

    await writeFailureCount(cache, backoffKey, nextFailures);
    if (cache) {
      try {
        await cache.put(cacheKey, response.clone());
      } catch {
        // Non-fatal: cache write failure must not fail the response
      }
    }

    return response;
  }
};
