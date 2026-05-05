import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import AppSelectionPersistence from "features/navigation/components/app-selection-persistence";
import { isApplicationKey } from "lib/navigation/applications";

type AppKeyLayoutProps = {
  children: ReactNode;
  params: Promise<{ appKey: string }>;
};

export default async function AppKeyLayout({ children, params }: AppKeyLayoutProps) {
  const { appKey } = await params;

  if (!isApplicationKey(appKey)) {
    notFound();
  }

  return <AppSelectionPersistence appKey={appKey}>{children}</AppSelectionPersistence>;
}
