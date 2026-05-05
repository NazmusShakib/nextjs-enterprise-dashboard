import { apiFailure, apiSuccess } from "lib/api/response";
import type {
  CreateDemoItemRequest,
  DemoItemsListResponse,
} from "lib/api/contracts/demo-items";
import { createDemoItem, isDemoItemStatus, listDemoItems } from "./_store";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validateCreatePayload(value: unknown): {
  valid: true;
  data: CreateDemoItemRequest;
} | {
  valid: false;
  message: string;
} {
  if (!value || typeof value !== "object") {
    return { valid: false, message: "Request body must be a JSON object." };
  }

  const payload = value as Partial<CreateDemoItemRequest>;

  if (!isNonEmptyString(payload.title)) {
    return { valid: false, message: "Field `title` is required." };
  }

  if (payload.status !== undefined && !isDemoItemStatus(payload.status)) {
    return { valid: false, message: "Field `status` must be todo, in_progress, or done." };
  }

  return {
    valid: true,
    data: {
      title: payload.title.trim(),
      description: typeof payload.description === "string" ? payload.description.trim() : "",
      status: payload.status,
    },
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const query = searchParams.get("q")?.trim().toLowerCase() ?? "";

  if (status && !isDemoItemStatus(status)) {
    return apiFailure(
      { message: "Query param `status` must be todo, in_progress, or done.", code: "INVALID_STATUS" },
      { status: 400 }
    );
  }

  let items = listDemoItems();

  if (status) {
    items = items.filter((item) => item.status === status);
  }

  if (query) {
    items = items.filter((item) => {
      const target = `${item.title} ${item.description}`.toLowerCase();
      return target.includes(query);
    });
  }

  const response: DemoItemsListResponse = {
    items,
    total: items.length,
  };

  return apiSuccess(response);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return apiFailure({ message: "Body must be valid JSON.", code: "INVALID_JSON" }, { status: 400 });
  }

  const validated = validateCreatePayload(body);
  if (!validated.valid) {
    return apiFailure({ message: validated.message, code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const created = createDemoItem(validated.data);
  return apiSuccess(created, { status: 201, message: "Demo item created." });
}
