import { notFound } from "next/navigation";
import { appModulesByKey } from "features/apps/modules/registry";
import { isApplicationKey } from "lib/navigation/applications";

type AppBlankTwoRoutePageProps = {
  params: Promise<{ appKey: string }>;
};

export default async function AppBlankTwoRoutePage({ params }: AppBlankTwoRoutePageProps) {
  const { appKey } = await params;

  if (!isApplicationKey(appKey)) {
    notFound();
  }

  const BlankTwoPage = appModulesByKey[appKey].pages.blankTwo;
  return <BlankTwoPage />;
}
