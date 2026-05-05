import type { NextRequest, NextResponse } from "next/server";

export type ProxyHandlerResult = NextResponse | undefined;

export type ProxyHandler = (
  request: NextRequest
) => ProxyHandlerResult | Promise<ProxyHandlerResult>;
