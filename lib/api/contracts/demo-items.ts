export type DemoItemStatus = "todo" | "in_progress" | "done";

export type DemoItem = {
  id: string;
  title: string;
  description: string;
  status: DemoItemStatus;
  createdAt: string;
  updatedAt: string;
};

export type DemoItemsListResponse = {
  items: DemoItem[];
  total: number;
};

export type CreateDemoItemRequest = {
  title: string;
  description?: string;
  status?: DemoItemStatus;
};

export type ReplaceDemoItemRequest = {
  title: string;
  description: string;
  status: DemoItemStatus;
};

export type PatchDemoItemRequest = Partial<ReplaceDemoItemRequest>;
