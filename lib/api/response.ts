import { NextResponse } from "next/server";
import type { ApiErrorShape, ApiResponse } from "lib/api/types";

export function apiSuccess<TData>(data: TData, init?: { status?: number; message?: string }) {
  const payload: ApiResponse<TData> = {
    success: true,
    data,
    message: init?.message,
  };

  return NextResponse.json(payload, { status: init?.status ?? 200 });
}

export function apiFailure(
  error: ApiErrorShape,
  init?: { status?: number }
) {
  const payload: ApiResponse<never> = {
    success: false,
    error,
  };

  return NextResponse.json(payload, { status: init?.status ?? 400 });
}
