import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  classifyAsset,
  fetchGitHubReleasesPayload,
  normalizeRawRelease,
  parseChangelogMarkdown,
} from "../src/lib/releases-core.ts";
import {
  formatBytes,
  refreshHeaderMeta,
  refreshLatestChangelog,
  refreshLatestReleases,
  refreshLatestStableTag,
} from "../src/lib/releases-client.ts";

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

const apiRoute = await import("../src/pages/api/releases.json.ts");
const bundledReleases = JSON.parse(
  readFileSync(new URL("../src/data/releases.json", import.meta.url), "utf8"),
);

const SAMPLE_CHANGELOG = `# Changelog

## [0.3.0-beta.1] - 2026-12-02

### Features
- Added edge release proxy

### Fixes
* Fixed star count sync

## [0.2.5] - 2026-12-01

### Improvements
- Faster startup probe
`;

function makeRawRelease(tag, prerelease = false) {
  return {
    tag_name: tag,
    name: `ruum ${tag.replace(/^v/, "")}`,
    published_at: "2026-12-01T12:00:00Z",
    prerelease,
    draft: false,
    html_url: `https://github.com/JsonLee12138/Ruum/releases/tag/${tag}`,
    assets: [
      {
        name: `ruum-${tag.replace(/^v/, "")}-aarch64-macos.dmg`,
        browser_download_url: `https://example.com/${tag}/ruum.dmg`,
        size: 20_971_520,
      },
      {
        name: `ruum-${tag.replace(/^v/, "")}-aarch64-macos.dmg.sha256`,
        browser_download_url: `https://example.com/${tag}/ruum.dmg.sha256`,
        size: 64,
      },
      {
        name: `ruum-${tag.replace(/^v/, "")}-x86_64.AppImage`,
        browser_download_url: `https://example.com/${tag}/ruum.AppImage`,
        size: 31_457_280,
      },
      {
        name: `ruum-${tag.replace(/^v/, "")}-x86_64-windows-setup.exe`,
        browser_download_url: `https://example.com/${tag}/ruum-setup.exe`,
        size: 18_874_368,
      },
      {
        name: "SHA256SUMS",
        browser_download_url: `https://example.com/${tag}/SHA256SUMS`,
        size: 512,
      },
      {
        name: "ruum.rb",
        browser_download_url: `https://example.com/${tag}/ruum.rb`,
        size: 1024,
      },
    ],
  };
}

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    removeItem(key) {
      store.delete(key);
    },
    clear() {
      store.clear();
    },
  };
}

async function withPatchedGlobals(patches, fn) {
  const originals = new Map();
  for (const [key, value] of Object.entries(patches)) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, {
      value,
      configurable: true,
      writable: true,
    });
  }
  try {
    return await fn();
  } finally {
    for (const [key, desc] of originals.entries()) {
      if (desc) {
        Object.defineProperty(globalThis, key, desc);
      } else {
        delete globalThis[key];
      }
    }
  }
}

test("releases-core classifyAsset ignores metadata files and classifies macOS, Linux, Windows assets", () => {
  for (const ignored of [
    "ruum.dmg.sha256",
    "SHA256SUMS",
    "ruum.dmg.sig",
    "manifest.json",
    "ruum.wixpdb",
    "ruum.rb",
    "NOTES.txt",
  ]) {
    assert.equal(
      classifyAsset({
        name: ignored,
        browser_download_url: `https://example.com/${ignored}`,
        size: 10,
      }),
      null,
    );
  }

  assert.deepEqual(
    classifyAsset({
      name: "ruum-0.2.5-aarch64-macos.dmg",
      browser_download_url: "https://example.com/mac.dmg",
      size: 100,
    }),
    {
      os: "macos",
      arch: "aarch64",
      format: ".dmg",
      label: "Disk Image (.dmg)",
      filename: "ruum-0.2.5-aarch64-macos.dmg",
      url: "https://example.com/mac.dmg",
      sha256Url: null,
      size: 100,
    },
  );

  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-arm64-macos.pkg",
      browser_download_url: "https://example.com/mac.pkg",
      size: 100,
    })?.arch,
    "aarch64",
  );
  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-macos.zip",
      browser_download_url: "https://example.com/mac.zip",
      size: 100,
    })?.arch,
    "universal",
  );
  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-x86_64.deb",
      browser_download_url: "https://example.com/linux.deb",
      size: 100,
    })?.os,
    "linux",
  );
  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-x86_64.rpm",
      browser_download_url: "https://example.com/linux.rpm",
      size: 100,
    })?.os,
    "linux",
  );
  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-aarch64.AppImage",
      browser_download_url: "https://example.com/linux.AppImage",
      size: 100,
    })?.format,
    "AppImage",
  );
  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-x86_64-linux.tar.gz",
      browser_download_url: "https://example.com/linux.tar.gz",
      size: 100,
    })?.format,
    ".tar.gz",
  );
  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-x86_64-windows-setup.exe",
      browser_download_url: "https://example.com/win.exe",
      size: 100,
    })?.os,
    "windows",
  );
  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-x86_64.msi",
      browser_download_url: "https://example.com/win.msi",
      size: 100,
    })?.format,
    ".msi",
  );
  assert.equal(
    classifyAsset({
      name: "ruum-0.2.5-x86_64-windows.zip",
      browser_download_url: "https://example.com/win.zip",
      size: 100,
    })?.format,
    ".zip",
  );
});

test("releases-core normalizeRawRelease and parseChangelogMarkdown normalize release data accurately", () => {
  assert.equal(normalizeRawRelease(undefined), null);

  const rawStable = makeRawRelease("v0.2.5", false);
  const normalized = normalizeRawRelease(rawStable);
  assert.ok(normalized);
  assert.equal(normalized.tag, "v0.2.5");
  assert.equal(normalized.sha256sumsUrl, "https://example.com/v0.2.5/SHA256SUMS");
  assert.equal(normalized.homebrewCaskUrl, "https://example.com/v0.2.5/ruum.rb");
  assert.equal(normalized.downloads.macos.length, 1);
  assert.equal(
    normalized.downloads.macos[0].sha256Url,
    "https://example.com/v0.2.5/ruum.dmg.sha256",
  );
  assert.equal(normalized.downloads.linux.length, 1);
  assert.equal(normalized.downloads.windows.length, 1);

  assert.deepEqual(parseChangelogMarkdown(""), []);
  const releaseMap = new Map([["v0.2.5", rawStable]]);
  const changelog = parseChangelogMarkdown(SAMPLE_CHANGELOG, "JsonLee12138/Ruum", releaseMap);
  assert.equal(changelog.length, 2);
  assert.equal(changelog[0].tag, "v0.3.0-beta.1");
  assert.equal(changelog[0].prerelease, true);
  assert.deepEqual(changelog[0].sections.features, ["Added edge release proxy"]);
  assert.deepEqual(changelog[0].sections.fixes, ["Fixed star count sync"]);
  assert.equal(
    changelog[0].releaseUrl,
    "https://github.com/JsonLee12138/Ruum/releases/tag/v0.3.0-beta.1",
  );
  assert.equal(changelog[1].prerelease, false);
  assert.deepEqual(changelog[1].sections.improvements, ["Faster startup probe"]);
});

test("releases-core fetchGitHubReleasesPayload handles live success, partial repo failure, and upstream failure", async () => {
  const seenAuth = [];
  const livePayload = await fetchGitHubReleasesPayload({
    repo: "JsonLee12138/Ruum",
    token: "ghp_test_token",
    fallbackStars: 5,
    fetchImpl: async (url, init) => {
      seenAuth.push(init?.headers?.Authorization ?? null);
      if (url.endsWith("/repos/JsonLee12138/Ruum")) {
        return new Response(JSON.stringify({ stargazers_count: 42 }), { status: 200 });
      }
      if (url.includes("/releases?")) {
        return new Response(
          JSON.stringify([
            { ...makeRawRelease("v0.9.9", false), draft: true },
            makeRawRelease("v0.3.0-beta.1", true),
            makeRawRelease("v0.2.5", false),
          ]),
          { status: 200 },
        );
      }
      return new Response(SAMPLE_CHANGELOG, { status: 200 });
    },
  });

  assert.equal(livePayload.stars, 42);
  assert.equal(livePayload.stable?.tag, "v0.2.5");
  assert.equal(livePayload.beta?.tag, "v0.3.0-beta.1");
  assert.equal(livePayload.changelog.length, 2);
  assert.deepEqual(seenAuth, ["Bearer ghp_test_token", "Bearer ghp_test_token", null]);

  const partialPayload = await fetchGitHubReleasesPayload({
    fallbackStars: 17,
    fetchImpl: async (url) => {
      if (url.endsWith("/repos/JsonLee12138/Ruum")) {
        return new Response("rate limited", { status: 403 });
      }
      if (url.includes("/releases?")) {
        return new Response(JSON.stringify([makeRawRelease("v0.2.5", false)]), { status: 200 });
      }
      return new Response("", { status: 404 });
    },
  });
  assert.equal(partialPayload.stars, 17);
  assert.equal(partialPayload.stable?.tag, "v0.2.5");

  await assert.rejects(
    () =>
      fetchGitHubReleasesPayload({
        fetchImpl: async (url) => {
          if (url.includes("/releases?")) {
            return new Response("upstream error", { status: 503 });
          }
          return new Response(JSON.stringify({ stargazers_count: 10 }), { status: 200 });
        },
      }),
    /GitHub releases API returned 503/,
  );
});

test("/api/releases.json GET handles cache miss -> live write, cache hit, and upstream fallback without cache poisoning", async () => {
  assert.equal(apiRoute.prerender, false);

  // 1. Cache miss + live GitHub success
  {
    const putCalls = [];
    const mockCaches = {
      default: {
        async match() {
          return undefined;
        },
        async put(key, res) {
          putCalls.push({ key, res });
        },
      },
    };

    const res = await withPatchedGlobals(
      {
        caches: mockCaches,
        fetch: async (url) => {
          const target = String(url);
          if (target.endsWith("/repos/JsonLee12138/Ruum")) {
            return new Response(JSON.stringify({ stargazers_count: 99 }), { status: 200 });
          }
          if (target.includes("/releases?")) {
            return new Response(JSON.stringify([makeRawRelease("v0.2.5", false)]), { status: 200 });
          }
          return new Response(SAMPLE_CHANGELOG, { status: 200 });
        },
      },
      () =>
        apiRoute.GET({
          request: new Request("https://ruum.example.com/api/releases.json"),
        }),
    );

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("X-Releases-Source"), "live");
    assert.match(res.headers.get("Cache-Control") || "", /s-maxage=1800/);
    const body = await res.json();
    assert.equal(body.stars, 99);
    assert.equal(body.stable.tag, "v0.2.5");
    assert.equal(putCalls.length, 1);
    assert.equal(putCalls[0].res.headers.get("X-Releases-Source"), "live");
  }

  // 2. Cache hit returns cached response without calling fetch
  {
    let fetchCalls = 0;
    const cachedResponse = new Response(JSON.stringify({ ...bundledReleases, stars: 77 }), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=1800, stale-while-revalidate=1800",
        "X-Releases-Source": "live",
      },
    });
    const mockCaches = {
      default: {
        async match() {
          return cachedResponse;
        },
        async put() {
          throw new Error("put must not be called on cache hit");
        },
      },
    };

    const res = await withPatchedGlobals(
      {
        caches: mockCaches,
        fetch: async () => {
          fetchCalls += 1;
          throw new Error("fetch must not be called on cache hit");
        },
      },
      () =>
        apiRoute.GET({
          request: new Request("https://ruum.example.com/api/releases.json"),
        }),
    );

    assert.equal(fetchCalls, 0);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("X-Releases-Source"), "live");
    const body = await res.json();
    assert.equal(body.stars, 77);
  }

  // 3. Upstream GitHub error returns fallback with short cache headers and does NOT write to caches.default
  {
    const putCalls = [];
    const mockCaches = {
      default: {
        async match() {
          return undefined;
        },
        async put(key, res) {
          putCalls.push({ key, res });
        },
      },
    };

    const res = await withPatchedGlobals(
      {
        caches: mockCaches,
        fetch: async () => new Response("bad gateway", { status: 502 }),
      },
      () =>
        apiRoute.GET({
          request: new Request("https://ruum.example.com/api/releases.json"),
        }),
    );

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("X-Releases-Source"), "fallback");
    const cacheControl = res.headers.get("Cache-Control") || "";
    assert.match(cacheControl, /s-maxage=60/);
    assert.equal(cacheControl.includes("s-maxage=1800"), false);
    assert.equal(putCalls.length, 0);
    const body = await res.json();
    assert.equal(body.stars, bundledReleases.stars);
    assert.equal(body.stable.tag, bundledReleases.stable.tag);
  }
});

test("releases-client has zero direct GitHub URLs, deduplicates concurrent /api/releases.json fetches, and falls back cleanly", async () => {
  const clientSrc = readFileSync(new URL("../src/lib/releases-client.ts", import.meta.url), "utf8");
  assert.equal(clientSrc.includes("api.github.com"), false);
  assert.equal(clientSrc.includes("raw.githubusercontent.com"), false);

  const memoryStorage = createMemoryStorage();
  const livePayload = {
    ...bundledReleases,
    stars: 123,
    stable: normalizeRawRelease(makeRawRelease("v0.3.0", false)),
    changelog: parseChangelogMarkdown(SAMPLE_CHANGELOG),
  };

  let fetchCalls = 0;
  await withPatchedGlobals(
    {
      window: {},
      sessionStorage: memoryStorage,
      fetch: async (url) => {
        fetchCalls += 1;
        assert.equal(url, "/api/releases.json");
        await new Promise((resolve) => setTimeout(resolve, 10));
        return new Response(JSON.stringify(livePayload), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    },
    async () => {
      const [headerMeta, releases, changelog, stableTag] = await Promise.all([
        refreshHeaderMeta({ tag: "v0.2.4", stars: 11 }),
        refreshLatestReleases(bundledReleases),
        refreshLatestChangelog(bundledReleases.changelog),
        refreshLatestStableTag("JsonLee12138/Ruum", "v0.2.4"),
      ]);

      assert.equal(fetchCalls, 1);
      assert.deepEqual(headerMeta, { tag: "v0.3.0", stars: 123 });
      assert.equal(releases.stars, 123);
      assert.equal(releases.stable?.tag, "v0.3.0");
      assert.equal(changelog.live, true);
      assert.equal(changelog.entries.length, 2);
      assert.equal(stableTag, "v0.3.0");

      // Subsequent call reads sessionStorage cache without another network request
      const cachedHeaderMeta = await refreshHeaderMeta({ tag: "v0.2.4", stars: 11 });
      assert.equal(fetchCalls, 1);
      assert.deepEqual(cachedHeaderMeta, { tag: "v0.3.0", stars: 123 });
    },
  );

  // Network/API failure returns fallbacks cleanly
  memoryStorage.clear();
  await withPatchedGlobals(
    {
      window: {},
      sessionStorage: memoryStorage,
      fetch: async () => {
        throw new Error("offline");
      },
    },
    async () => {
      const [headerMeta, releases, changelog, stableTag] = await Promise.all([
        refreshHeaderMeta({ tag: "v0.2.4", stars: 11 }),
        refreshLatestReleases(bundledReleases),
        refreshLatestChangelog(bundledReleases.changelog),
        refreshLatestStableTag("JsonLee12138/Ruum", "v0.2.4"),
      ]);

      assert.deepEqual(headerMeta, { tag: "v0.2.4", stars: 11 });
      assert.equal(releases.stable?.tag, bundledReleases.stable.tag);
      assert.equal(changelog.live, false);
      assert.equal(changelog.entries, bundledReleases.changelog);
      assert.equal(stableTag, "v0.2.4");
    },
  );

  assert.equal(formatBytes(0), "—");
  assert.equal(formatBytes(Number.NaN), "—");
  assert.equal(formatBytes(20 * 1024 * 1024), "20.0 MB");

  const headerSrc = readFileSync(
    new URL("../src/components/Header.astro", import.meta.url),
    "utf8",
  );
  assert.match(headerSrc, /<span data-github-stars class="font-mono text-\[11px\] tabular-nums">/);
  assert.match(headerSrc, /GitHub ★ <span data-github-stars>\{stars\}<\/span>/);
  assert.match(headerSrc, /refreshHeaderMeta/);
});
