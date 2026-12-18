import { NextResponse } from "next/server";
import { REGION_COOKIE, LANG_COOKIE, REGIONS, normalizeRegion, regionFromCountry } from "./data/regions";

const YEAR = 60 * 60 * 24 * 365;
const COOKIE_OPTS = { path: "/", maxAge: YEAR, sameSite: "lax" };

/**
 * Resolves the visitor's region (fr | us) and language (fr | en) once,
 * on the server, so the first paint is already correct (no flash).
 *
 * Priority: ?region= / ?lang= query → saved cookies → CDN geo header
 * → Accept-Language.
 */
export function middleware(request) {
  const { searchParams } = request.nextUrl;
  const acceptLang = request.headers.get("accept-language") || "";

  // 1. Explicit query overrides (shareable links: /?region=fr, /?lang=en)
  const qCountry = searchParams.get("country");
  const qRegion =
    normalizeRegion(searchParams.get("region")) || (qCountry ? regionFromCountry(qCountry) : null);
  const qLangRaw = searchParams.get("lang");
  const qLang = qLangRaw === "fr" || qLangRaw === "en" ? qLangRaw : null;

  // 2. Saved preference
  const savedRegion = normalizeRegion(request.cookies.get(REGION_COOKIE)?.value);
  const savedLangRaw = request.cookies.get(LANG_COOKIE)?.value;
  const savedLang = savedLangRaw === "fr" || savedLangRaw === "en" ? savedLangRaw : null;

  // 3. Geo detection
  const cdnCountry =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    request.headers.get("cloudfront-viewer-country") ||
    request.headers.get("x-country-code");

  const region = qRegion || savedRegion || regionFromCountry(cdnCountry, acceptLang);
  const lang = qLang || (qRegion ? REGIONS[qRegion].defaultLang : null) || savedLang || REGIONS[region].defaultLang;

  // Pass the resolved values to the server components of this request.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-user-region", region);
  requestHeaders.set("x-user-locale", lang);
  const response = NextResponse.next({ request: { headers: requestHeaders } });

  if (region !== savedRegion) response.cookies.set(REGION_COOKIE, region, COOKIE_OPTS);
  if (lang !== savedLang) response.cookies.set(LANG_COOKIE, lang, COOKIE_OPTS);
  return response;
}

export const config = {
  // Pages only: skip API routes, Next internals and any file with an extension.
  matcher: ["/((?!api|_next/static|_next/image|images|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)"],
};
