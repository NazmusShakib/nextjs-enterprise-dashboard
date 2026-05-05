import { notFound, redirect } from "next/navigation";
import { buildAppScopedPath, isApplicationKey } from "lib/navigation/applications";

type AppHomePageProps = {
  params: Promise<{ appKey: string }>;
};

export default async function AppHomePage({ params }: AppHomePageProps) {
  const { appKey } = await params;

  if (!isApplicationKey(appKey)) {
    notFound();
  }

  redirect(buildAppScopedPath(appKey, "dashboard"));
}
