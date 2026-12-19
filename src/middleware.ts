import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, enToFrSegment, frOnlySegmentToEn, isLocale } from "@/lib/i18n";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0];

  // Pas de langue dans l'URL : redirection selon le navigateur.
  if (!first || !isLocale(first)) {
    const accept = req.headers.get("accept-language") ?? "";
    const locale = /^en\b/i.test(accept) ? "en" : defaultLocale;
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  if (first === "en" && parts[1]) {
    // URL française utilisée en anglais : redirection vers l'URL anglaise canonique.
    const enSeg = frOnlySegmentToEn(parts[1]);
    if (enSeg) {
      const url = req.nextUrl.clone();
      parts[1] = enSeg;
      url.pathname = "/" + parts.join("/");
      return NextResponse.redirect(url, 308);
    }
    // URL anglaise : réécriture interne vers le dossier français.
    const frSeg = enToFrSegment(parts[1]);
    if (frSeg) {
      const url = req.nextUrl.clone();
      parts[1] = frSeg;
      url.pathname = "/" + parts.join("/");
      return NextResponse.rewrite(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|keystatic|_next|favicon|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|images|cv-|.*\\..*).*)"],
};
