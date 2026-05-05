"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";

import { createAppTheme } from "assets/theme";
import { createNavLinks } from "features/navigation/nav-links";
import { SELECTED_APP_STORAGE_KEY } from "lib/navigation/storage-keys";
import {
  DEFAULT_APPLICATION_KEY,
  parseApplicationKeyFromPath,
  type ApplicationKey,
  buildAppScopedPath,
} from "lib/navigation/applications";

import Sidenav from "shared/Sidenav";
import Configurator from "shared/Configurator";
import AppFooter from "shared/Footer/AppFooter";
import AuthFooter from "shared/Footer/AuthFooter";

import {
  VisionUIControllerProvider,
  useVisionUIController,
  setColorMode,
} from "context";

type AppShellProps = {
  children: ReactNode;
};

const COLOR_MODE_STORAGE_KEY = "vision-ui-color-mode";
const LEGACY_ROUTE_TO_SCOPED_SECTION = {
  "/dashboard": "dashboard",
  "/blank": "blank",
  "/blank-two": "blank-two",
  "/zustand-demo": "zustand-demo",
  "/api-demo": "api-demo",
} as const;

function readStoredApplicationKey() {
  const stored = window.localStorage.getItem(SELECTED_APP_STORAGE_KEY) ?? "";
  const normalizedPath = stored.startsWith("/apps/") ? stored : `/apps/${stored}`;
  return parseApplicationKeyFromPath(normalizedPath) ?? DEFAULT_APPLICATION_KEY;
}

function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [controller, dispatch] = useVisionUIController();
  const { direction, sidenavColor, colorMode, miniSidenav } = controller;
  const [selectedApp, setSelectedApp] = useState<ApplicationKey>(DEFAULT_APPLICATION_KEY);
  const theme = useMemo(() => createAppTheme(colorMode), [colorMode]);
  const navLinks = useMemo(() => createNavLinks(selectedApp), [selectedApp]);
  const appFromPath = pathname ? parseApplicationKeyFromPath(pathname) : null;
  const showSidenav =
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/apps") ||
    pathname?.startsWith("/blank") ||
    pathname?.startsWith("/zustand-demo") ||
    pathname?.startsWith("/api-demo");
  const isAuthRoute = pathname === "/signin" || pathname === "/signup";

  useEffect(() => {
    document.body.setAttribute("dir", direction);
  }, [direction]);

  useEffect(() => {
    const storedMode = window.localStorage.getItem(COLOR_MODE_STORAGE_KEY);
    if (storedMode === "dark" || storedMode === "light") {
      setColorMode(dispatch, storedMode);
    }
  }, [dispatch]);

  useEffect(() => {
    window.localStorage.setItem(COLOR_MODE_STORAGE_KEY, colorMode);
    document.documentElement.setAttribute("data-theme-mode", colorMode);
    document.documentElement.style.colorScheme = colorMode;
  }, [colorMode]);

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  useEffect(() => {
    if (!pathname) {
      return;
    }

    if (appFromPath) {
      setSelectedApp(appFromPath);
      return;
    }

    setSelectedApp(readStoredApplicationKey());
  }, [appFromPath, pathname]);

  useEffect(() => {
    if (!pathname) {
      return;
    }

    const legacySection = LEGACY_ROUTE_TO_SCOPED_SECTION[pathname as keyof typeof LEGACY_ROUTE_TO_SCOPED_SECTION];

    if (!legacySection) {
      return;
    }

    const appKey = appFromPath ?? readStoredApplicationKey();
    router.replace(buildAppScopedPath(appKey, legacySection));
  }, [appFromPath, pathname, router]);

  return (
    <AppRouterCacheProvider options={{ key: "mui" }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {showSidenav ? (
          <Sidenav
            color={sidenavColor}
            brandName="Catena Cloud"
            links={navLinks}
          />
        ) : null}
        {showSidenav ? <Configurator /> : null}
        <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          <Box component="main" sx={{ flex: 1 }}>
            {children}
          </Box>
          {isAuthRoute ? null : <AppFooter withSidenav={Boolean(showSidenav)} miniSidenav={miniSidenav} />}
        </Box>
        {isAuthRoute ? <AuthFooter /> : null}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}

type ProvidersProps = {
  children: ReactNode;
};

export default function Providers({ children }: ProvidersProps) {
  return (
    <VisionUIControllerProvider>
      <AppShell>{children}</AppShell>
    </VisionUIControllerProvider>
  );
}
