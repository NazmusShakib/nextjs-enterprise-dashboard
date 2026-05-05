import { NextResponse, type NextRequest } from "next/server";
import type { ProxyHandler } from "lib/proxy/types";

const routeAliases: Record<string, string> = {
  "401": "/401",
  "404": "/404",
  "501": "/501",
  dashboard: "/dashboard",
  blank: "/blank",
  "blank-two": "/blank-two",
  signin: "/signin",
  signup: "/signup",
};

export const routeAliasHandler: ProxyHandler = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const route = pathname.replace(/^\/+/, "").replace(/\/+$/, "");
  const canonicalPath = routeAliases[route.toLowerCase()];

  if (canonicalPath && pathname !== canonicalPath) {
    const url = request.nextUrl.clone();
    url.pathname = canonicalPath;
    return NextResponse.redirect(url);
  }

  return undefined;
};
