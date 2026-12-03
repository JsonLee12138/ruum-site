import type { APIRoute } from "astro";
import bundledReleases from "../../data/releases.json" with { type: "json" };
import {
  DEFAULT_REPO,
  DEFAULT_WORKER_ORIGIN,
  fetchGitHubReleasesPayload,
  type ReleasesPayload,
} from "../../lib/releases-core";

export const prerender = false;

const LIVE_CACHE_CONTROL = "public, max-age=300, s-maxage=1800, stale-while-revalidate=1800";
const FALLBACK_CACHE_CONTROL = "public, max-age=60, s-maxage=60";

interface EdgeCache {
  match(request: Request | string): Promise<Response | undefined>;
  put(request: Request | string, response: Response): Promise<void>;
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
): Response {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      "X-Releases-Source": source,
    },
  });
}

export const GET: APIRoute = async ({ request }) => {
  const cache = getEdgeCache();
  const cacheKey = new Request(new URL("/api/releases.json", request.url).toString(), {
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
    }

    return response;
  } catch {
    return jsonResponse(fallbackPayload, "fallback", FALLBACK_CACHE_CONTROL);
  }
};
