import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "fr", "ar"] as const;

function preferredLocale(request: NextRequest): string {
  const header = (request.headers.get("accept-language") ?? "").toLowerCase();
  if (header.startsWith("ar") || header.includes(",ar")) return "ar";
  if (header.startsWith("fr") || header.includes(",fr")) return "fr";
  return "en";
}

/** Redirect locale-less paths to /en, /fr or /ar based on browser settings. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
