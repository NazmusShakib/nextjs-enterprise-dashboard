import { apiClient } from "lib/api/client";
import type {
  CreateDemoItemRequest,
  DemoItem,
  DemoItemsListResponse,
  DemoItemStatus,
  PatchDemoItemRequest,
  ReplaceDemoItemRequest,
} from "lib/api/contracts/demo-items";

const demoItemsBasePath = "/api/demo-items";

type ListQuery = {
  status?: DemoItemStatus;
  q?: string;
};

export const demoItemsApi = {
  list: (query?: ListQuery) =>
    apiClient.get<DemoItemsListResponse>(demoItemsBasePath, { query }),
  getById: (id: string) =>
    apiClient.get<DemoItem>(`${demoItemsBasePath}/${id}`),
  create: (payload: CreateDemoItemRequest) =>
    apiClient.post<DemoItem, CreateDemoItemRequest>(demoItemsBasePath, payload),
  replace: (id: string, payload: ReplaceDemoItemRequest) =>
    apiClient.put<DemoItem, ReplaceDemoItemRequest>(`${demoItemsBasePath}/${id}`, payload),
  patch: (id: string, payload: PatchDemoItemRequest) =>
    apiClient.patch<DemoItem, PatchDemoItemRequest>(`${demoItemsBasePath}/${id}`, payload),
  remove: (id: string) =>
    apiClient.delete<{ id: string }>(`${demoItemsBasePath}/${id}`),
};
