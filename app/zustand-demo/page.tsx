import { redirect } from "next/navigation";
import { getSelectedAppScopedPath } from "lib/navigation/selected-app-server";

export default async function ZustandLegacyPage() {
  redirect(await getSelectedAppScopedPath("zustand-demo"));
}
