import { NextResponse, type NextRequest } from "next/server";
import type { ProxyHandler } from "lib/proxy/types";

export async function runProxyPipeline(request: NextRequest, handlers: ProxyHandler[]) {
  for (const handler of handlers) {
    const response = await handler(request);

    if (response) {
      return response;
    }
  }

  return NextResponse.next();
}
