"use client";

import { useEffect, type ReactNode } from "react";
import type { ApplicationKey } from "lib/navigation/applications";
import { SELECTED_APP_COOKIE_KEY, SELECTED_APP_STORAGE_KEY } from "lib/navigation/storage-keys";

type AppSelectionPersistenceProps = {
  appKey: ApplicationKey;
  children: ReactNode;
};

function AppSelectionPersistence({ appKey, children }: AppSelectionPersistenceProps) {
  useEffect(() => {
    window.localStorage.setItem(SELECTED_APP_STORAGE_KEY, appKey);
    document.cookie = `${SELECTED_APP_COOKIE_KEY}=${appKey}; path=/; max-age=31536000; SameSite=Lax`;
  }, [appKey]);

  return <>{children}</>;
}

export default AppSelectionPersistence;
