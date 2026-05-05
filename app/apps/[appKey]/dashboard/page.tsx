import { notFound } from "next/navigation";
import { appModulesByKey } from "features/apps/modules/registry";
import { isApplicationKey } from "lib/navigation/applications";

type AppDashboardRoutePageProps = {
  params: Promise<{ appKey: string }>;
};

export default async function AppDashboardRoutePage({ params }: AppDashboardRoutePageProps) {
  const { appKey } = await params;

  if (!isApplicationKey(appKey)) {
    notFound();
  }

  const DashboardPage = appModulesByKey[appKey].pages.dashboard;
  return <DashboardPage />;
}
