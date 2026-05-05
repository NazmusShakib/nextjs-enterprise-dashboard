import { ApiClientError, isApiErrorShape } from "lib/api/error";
import { buildUrl } from "lib/api/query";
import type { ApiFailure, ApiRequestOptions, ApiResponse, ApiSuccess } from "lib/api/types";

function isApiSuccess<TData>(value: unknown): value is ApiSuccess<TData> {
  if (!value || typeof value !== "object") {
    return false;
  }

  return (value as ApiSuccess<TData>).success === true && "data" in (value as object);
}

function isApiFailure(value: unknown): value is ApiFailure {
  if (!value || typeof value !== "object") {
    return false;
  }

  const maybe = value as ApiFailure;
  return maybe.success === false && isApiErrorShape(maybe.error);
}

async function parseResponseBody(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function getRequestBaseUrl() {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
}

function resolveUrl(path: string, query?: ApiRequestOptions["query"]) {
  const target = /^https?:\/\//i.test(path) ? path : `${getRequestBaseUrl()}${path}`;
  return buildUrl(target, query);
}

export async function apiRequest<TResponse, TBody = unknown>(
  path: string,
  options: ApiRequestOptions<TBody> = {}
): Promise<TResponse> {
  const {
    method = "GET",
    body,
    headers,
    query,
    cache = "no-store",
    credentials = "same-origin",
    signal,
    responseMode = "data",
  } = options;

  const finalHeaders = new Headers(headers ?? {});
  const hasJsonBody = body !== undefined && body !== null && !(body instanceof FormData);

  if (hasJsonBody && !finalHeaders.has("Content-Type")) {
    finalHeaders.set("Content-Type", "application/json");
  }

  if (!finalHeaders.has("Accept")) {
    finalHeaders.set("Accept", "application/json");
  }

  const response = await fetch(resolveUrl(path, query), {
    method,
    headers: finalHeaders,
    body: hasJsonBody ? JSON.stringify(body) : (body as BodyInit | null | undefined),
    cache,
    credentials,
    signal,
  });

  const parsed = await parseResponseBody(response);

  if (!response.ok) {
    if (isApiFailure(parsed)) {
      throw new ApiClientError(parsed.error.message, {
        status: response.status,
        code: parsed.error.code,
        details: parsed.error.details,
      });
    }

    if (parsed && typeof parsed === "object" && "message" in parsed) {
      const message = String((parsed as { message?: unknown }).message ?? "Request failed");
      throw new ApiClientError(message, { status: response.status, details: parsed });
    }

    throw new ApiClientError("Request failed", { status: response.status, details: parsed });
  }

  if (responseMode === "raw") {
    return parsed as TResponse;
  }

  if (isApiSuccess<TResponse>(parsed)) {
    return parsed.data;
  }

  return parsed as TResponse;
}

export const apiClient = {
  get: <TResponse>(path: string, options: Omit<ApiRequestOptions, "method" | "body"> = {}) =>
    apiRequest<TResponse>(path, { ...options, method: "GET" }),
  post: <TResponse, TBody>(path: string, body: TBody, options: Omit<ApiRequestOptions<TBody>, "method" | "body"> = {}) =>
    apiRequest<TResponse, TBody>(path, { ...options, method: "POST", body }),
  put: <TResponse, TBody>(path: string, body: TBody, options: Omit<ApiRequestOptions<TBody>, "method" | "body"> = {}) =>
    apiRequest<TResponse, TBody>(path, { ...options, method: "PUT", body }),
  patch: <TResponse, TBody>(path: string, body: TBody, options: Omit<ApiRequestOptions<TBody>, "method" | "body"> = {}) =>
    apiRequest<TResponse, TBody>(path, { ...options, method: "PATCH", body }),
  delete: <TResponse>(path: string, options: Omit<ApiRequestOptions, "method" | "body"> = {}) =>
    apiRequest<TResponse>(path, { ...options, method: "DELETE" }),
};

export type { ApiResponse };
