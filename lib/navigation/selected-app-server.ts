import { cookies } from "next/headers";
import {
  DEFAULT_APPLICATION_KEY,
  type AppScopedSection,
  buildAppScopedPath,
  isApplicationKey,
} from "lib/navigation/applications";
import { SELECTED_APP_COOKIE_KEY } from "lib/navigation/storage-keys";

export async function getSelectedApplicationKeyFromRequest() {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(SELECTED_APP_COOKIE_KEY)?.value ?? "";

  if (isApplicationKey(cookieValue)) {
    return cookieValue;
  }

  return DEFAULT_APPLICATION_KEY;
}

export async function getSelectedAppScopedPath(section: AppScopedSection) {
  const appKey = await getSelectedApplicationKeyFromRequest();
  return buildAppScopedPath(appKey, section);
}
