import type {
  CreateDemoItemRequest,
  DemoItem,
  DemoItemStatus,
  PatchDemoItemRequest,
  ReplaceDemoItemRequest,
} from "lib/api/contracts/demo-items";

const seedTimestamp = new Date().toISOString();

const items: DemoItem[] = [
  {
    id: "demo-1",
    title: "Design API contract",
    description: "Define payload and status code conventions.",
    status: "done",
    createdAt: seedTimestamp,
    updatedAt: seedTimestamp,
  },
  {
    id: "demo-2",
    title: "Implement route handler",
    description: "Create GET/POST/PUT/PATCH/DELETE handlers.",
    status: "in_progress",
    createdAt: seedTimestamp,
    updatedAt: seedTimestamp,
  },
];

const demoStatusSet = new Set<DemoItemStatus>(["todo", "in_progress", "done"]);

export function isDemoItemStatus(value: unknown): value is DemoItemStatus {
  return typeof value === "string" && demoStatusSet.has(value as DemoItemStatus);
}

export function listDemoItems() {
  return [...items];
}

export function findDemoItemById(id: string) {
  return items.find((item) => item.id === id) ?? null;
}

export function createDemoItem(payload: CreateDemoItemRequest) {
  const now = new Date().toISOString();
  const item: DemoItem = {
    id: crypto.randomUUID(),
    title: payload.title,
    description: payload.description?.trim() ?? "",
    status: payload.status ?? "todo",
    createdAt: now,
    updatedAt: now,
  };

  items.unshift(item);
  return item;
}

export function replaceDemoItem(id: string, payload: ReplaceDemoItemRequest) {
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) {
    return null;
  }

  const current = items[index];
  const next: DemoItem = {
    ...current,
    title: payload.title,
    description: payload.description,
    status: payload.status,
    updatedAt: new Date().toISOString(),
  };

  items[index] = next;
  return next;
}

export function patchDemoItem(id: string, payload: PatchDemoItemRequest) {
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) {
    return null;
  }

  const current = items[index];
  const next: DemoItem = {
    ...current,
    title: payload.title ?? current.title,
    description: payload.description ?? current.description,
    status: payload.status ?? current.status,
    updatedAt: new Date().toISOString(),
  };

  items[index] = next;
  return next;
}

export function removeDemoItem(id: string) {
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) {
    return false;
  }

  items.splice(index, 1);
  return true;
}
