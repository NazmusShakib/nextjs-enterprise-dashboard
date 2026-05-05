import { notFound } from "next/navigation";
import { appModulesByKey } from "features/apps/modules/registry";
import { isApplicationKey } from "lib/navigation/applications";

type AppBlankRoutePageProps = {
  params: Promise<{ appKey: string }>;
};

export default async function AppBlankRoutePage({ params }: AppBlankRoutePageProps) {
  const { appKey } = await params;

  if (!isApplicationKey(appKey)) {
    notFound();
  }

  const BlankPage = appModulesByKey[appKey].pages.blank;
  return <BlankPage />;
}
