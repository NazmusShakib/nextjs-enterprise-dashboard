export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type QueryParamValue = string | number | boolean | null | undefined;

export type QueryParams = Record<string, QueryParamValue | QueryParamValue[]>;

export type ApiRequestOptions<TBody = unknown> = {
  method?: HttpMethod;
  body?: TBody;
  headers?: HeadersInit;
  query?: QueryParams;
  cache?: RequestCache;
  credentials?: RequestCredentials;
  signal?: AbortSignal;
  responseMode?: "data" | "raw";
};

export type ApiErrorShape = {
  message: string;
  code?: string;
  details?: unknown;
};

export type ApiSuccess<TData> = {
  success: true;
  data: TData;
  message?: string;
};

export type ApiFailure = {
  success: false;
  error: ApiErrorShape;
};

export type ApiResponse<TData> = ApiSuccess<TData> | ApiFailure;
