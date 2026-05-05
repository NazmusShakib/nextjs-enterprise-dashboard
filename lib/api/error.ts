import type { ApiErrorShape } from "lib/api/types";

type ApiClientErrorOptions = {
  status: number;
  code?: string;
  details?: unknown;
};

export class ApiClientError extends Error {
  status: number;
  code?: string;
  details?: unknown;

  constructor(message: string, { status, code, details }: ApiClientErrorOptions) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function isApiErrorShape(value: unknown): value is ApiErrorShape {
  if (!value || typeof value !== "object") {
    return false;
  }

  const maybe = value as ApiErrorShape;
  return typeof maybe.message === "string";
}
