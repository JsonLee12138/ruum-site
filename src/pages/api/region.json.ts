import type { APIRoute } from "astro";
import { normalizeCountryCode } from "../../lib/pricing-region";

export const prerender = false;

interface CloudflareRequest extends Request {
  cf?: {
    country?: unknown;
  };
}

export const GET: APIRoute = ({ request }) => {
  const cfCountry = (request as CloudflareRequest).cf?.country;
  const headerCountry = request.headers.get("CF-IPCountry");
  const country = normalizeCountryCode(cfCountry) ?? normalizeCountryCode(headerCountry);

  return new Response(JSON.stringify({ country }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      Vary: "CF-IPCountry",
    },
  });
};
