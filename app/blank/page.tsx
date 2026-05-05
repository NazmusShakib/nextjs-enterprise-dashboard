import { redirect } from "next/navigation";
import { getSelectedAppScopedPath } from "lib/navigation/selected-app-server";

export default async function BlankLegacyPage() {
  redirect(await getSelectedAppScopedPath("blank"));
}
