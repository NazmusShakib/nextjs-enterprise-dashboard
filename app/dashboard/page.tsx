import { redirect } from "next/navigation";
import { getSelectedAppScopedPath } from "lib/navigation/selected-app-server";

export default async function DashboardLegacyPage() {
  redirect(await getSelectedAppScopedPath("dashboard"));
}
