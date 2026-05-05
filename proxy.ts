import type { NextRequest } from "next/server";
import { runProxyPipeline } from "lib/proxy/run-pipeline";
import { routeAliasHandler } from "lib/proxy/handlers/route-alias";

const handlers = [routeAliasHandler];

export function proxy(request: NextRequest) {
  return runProxyPipeline(request, handlers);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
