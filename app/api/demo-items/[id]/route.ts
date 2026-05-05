import { apiFailure, apiSuccess } from "lib/api/response";
import type {
  PatchDemoItemRequest,
  ReplaceDemoItemRequest,
} from "lib/api/contracts/demo-items";
import {
  findDemoItemById,
  isDemoItemStatus,
  patchDemoItem,
  removeDemoItem,
  replaceDemoItem,
} from "../_store";

type RouteContext = {
  params: Promise<{ id: string }> | { id: string };
};

async function resolveId(context: RouteContext) {
  const params = await Promise.resolve(context.params);
  return params.id;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validateReplacePayload(value: unknown): {
  valid: true;
  data: ReplaceDemoItemRequest;
} | {
  valid: false;
  message: string;
} {
  if (!value || typeof value !== "object") {
    return { valid: false, message: "Request body must be a JSON object." };
  }

  const payload = value as Partial<ReplaceDemoItemRequest>;

  if (!isNonEmptyString(payload.title)) {
    return { valid: false, message: "Field `title` is required." };
  }

  if (typeof payload.description !== "string") {
    return { valid: false, message: "Field `description` is required." };
  }

  if (!isDemoItemStatus(payload.status)) {
    return { valid: false, message: "Field `status` must be todo, in_progress, or done." };
  }

  return {
    valid: true,
    data: {
      title: payload.title.trim(),
      description: payload.description.trim(),
      status: payload.status,
    },
  };
}

function validatePatchPayload(value: unknown): {
  valid: true;
  data: PatchDemoItemRequest;
} | {
  valid: false;
  message: string;
} {
  if (!value || typeof value !== "object") {
    return { valid: false, message: "Request body must be a JSON object." };
  }

  const payload = value as Partial<PatchDemoItemRequest>;
  const hasTitle = payload.title !== undefined;
  const hasDescription = payload.description !== undefined;
  const hasStatus = payload.status !== undefined;

  if (!hasTitle && !hasDescription && !hasStatus) {
    return { valid: false, message: "At least one field is required for PATCH." };
  }

  if (hasTitle && !isNonEmptyString(payload.title)) {
    return { valid: false, message: "Field `title` must be a non-empty string when provided." };
  }

  if (hasDescription && typeof payload.description !== "string") {
    return { valid: false, message: "Field `description` must be a string when provided." };
  }

  if (hasStatus && !isDemoItemStatus(payload.status)) {
    return { valid: false, message: "Field `status` must be todo, in_progress, or done." };
  }

  const title = payload.title;
  const description = payload.description;
  const status = payload.status;

  return {
    valid: true,
    data: {
      title: hasTitle && typeof title === "string" ? title.trim() : undefined,
      description:
        hasDescription && typeof description === "string" ? description.trim() : undefined,
      status: hasStatus ? status : undefined,
    },
  };
}

export async function GET(_request: Request, context: RouteContext) {
  const id = await resolveId(context);
  const item = findDemoItemById(id);

  if (!item) {
    return apiFailure({ message: "Demo item not found.", code: "NOT_FOUND" }, { status: 404 });
  }

  return apiSuccess(item);
}

export async function PUT(request: Request, context: RouteContext) {
  const id = await resolveId(context);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiFailure({ message: "Body must be valid JSON.", code: "INVALID_JSON" }, { status: 400 });
  }

  const validated = validateReplacePayload(body);
  if (!validated.valid) {
    return apiFailure({ message: validated.message, code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const updated = replaceDemoItem(id, validated.data);
  if (!updated) {
    return apiFailure({ message: "Demo item not found.", code: "NOT_FOUND" }, { status: 404 });
  }

  return apiSuccess(updated, { message: "Demo item replaced." });
}

export async function PATCH(request: Request, context: RouteContext) {
  const id = await resolveId(context);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiFailure({ message: "Body must be valid JSON.", code: "INVALID_JSON" }, { status: 400 });
  }

  const validated = validatePatchPayload(body);
  if (!validated.valid) {
    return apiFailure({ message: validated.message, code: "VALIDATION_ERROR" }, { status: 400 });
  }

  const updated = patchDemoItem(id, validated.data);
  if (!updated) {
    return apiFailure({ message: "Demo item not found.", code: "NOT_FOUND" }, { status: 404 });
  }

  return apiSuccess(updated, { message: "Demo item updated." });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const id = await resolveId(context);
  const removed = removeDemoItem(id);

  if (!removed) {
    return apiFailure({ message: "Demo item not found.", code: "NOT_FOUND" }, { status: 404 });
  }

  return apiSuccess({ id }, { message: "Demo item deleted." });
}
