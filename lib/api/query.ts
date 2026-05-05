import type { QueryParams, QueryParamValue } from "lib/api/types";

function appendQueryValue(params: URLSearchParams, key: string, value: QueryParamValue) {
  if (value === undefined || value === null) {
    return;
  }

  params.append(key, String(value));
}

export function buildUrl(path: string, query?: QueryParams): string {
  if (!query) {
    return path;
  }

  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      value.forEach((entry) => appendQueryValue(params, key, entry));
      continue;
    }

    appendQueryValue(params, key, value);
  }

  const queryString = params.toString();
  if (!queryString) {
    return path;
  }

  return `${path}${path.includes("?") ? "&" : "?"}${queryString}`;
}
