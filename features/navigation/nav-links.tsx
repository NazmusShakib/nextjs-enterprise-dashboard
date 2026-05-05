import type { ReactNode } from "react";
import {
  FiCreditCard,
  FiAlertCircle,
  FiAlertTriangle,
  FiCode,
  FiCornerDownRight,
  FiFileText,
  FiFolder,
  FiHome,
  FiLayers,
  FiLock,
  FiLogIn,
  FiPackage,
  FiSearch,
  FiSettings,
  FiTool,
  FiUserPlus,
} from "react-icons/fi";
import {
  DEFAULT_APPLICATION_KEY,
  type ApplicationKey,
  buildAppScopedPath,
} from "../../lib/navigation/applications";

export type NavigationLink = {
  label: string;
  href?: string;
  icon: ReactNode;
  children?: NavigationLink[];
  activeKind?: "application" | "page";
  menuKind?: "default" | "application-group" | "application-item";
};

const applicationNavItems: Array<{ key: ApplicationKey; label: string }> = [
  { key: "ticket", label: "Ticket" },
  { key: "crm", label: "CRM" },
  { key: "subscription", label: "Subscription" },
];

function getApplicationIcon(appKey: ApplicationKey) {
  switch (appKey) {
    case "ticket":
      return <FiTool size={17} />;
    case "crm":
      return <FiPackage size={17} />;
    case "subscription":
      return <FiCreditCard size={17} />;
    default:
      return <FiLayers size={17} />;
  }
}

export function createNavLinks(selectedApp: ApplicationKey) {
  return [
    {
      label: "Applications",
      icon: <FiLayers size={17} />,
      menuKind: "application-group",
      children: applicationNavItems.map((app) => ({
        label: app.label,
        href: buildAppScopedPath(app.key, "dashboard"),
        icon: getApplicationIcon(app.key),
        activeKind: "application" as const,
        menuKind: "application-item",
      })),
    },
    {
      label: "Dashboard",
      href: buildAppScopedPath(selectedApp, "dashboard"),
      icon: <FiHome size={17} />,
    },
    {
      label: "Blank Page",
      href: buildAppScopedPath(selectedApp, "blank"),
      icon: <FiFileText size={17} />,
    },
    {
      label: "Blank Page 2",
      href: buildAppScopedPath(selectedApp, "blank-two"),
      icon: <FiFileText size={17} />,
    },
    {
      label: "Zustand Demo",
      href: buildAppScopedPath(selectedApp, "zustand-demo"),
      icon: <FiLayers size={17} />,
    },
    {
      label: "API Demo",
      href: buildAppScopedPath(selectedApp, "api-demo"),
      icon: <FiCode size={17} />,
    },
    {
      label: "Error Pages",
      icon: <FiAlertCircle size={17} />,
      children: [
        {
          label: "HTTP Status",
          icon: <FiAlertTriangle size={17} />,
          children: [
            {
              label: "404 Not Found",
              href: "/404",
              icon: <FiSearch size={17} />,
            },
            {
              label: "401 Unauthorized",
              href: "/401",
              icon: <FiLock size={17} />,
            },
            {
              label: "501 Not Implemented",
              href: "/501",
              icon: <FiSettings size={17} />,
            },
          ],
        },
        {
          label: "Placeholder Group",
          icon: <FiFolder size={17} />,
          children: [
            {
              label: "Level 3 Placeholder",
              href: buildAppScopedPath(selectedApp, "blank-two"),
              icon: <FiCornerDownRight size={17} />,
            },
          ],
        },
      ],
    },
    {
      label: "Signin",
      href: "/signin",
      icon: <FiLogIn size={17} />,
    },
    {
      label: "Signup",
      href: "/signup",
      icon: <FiUserPlus size={17} />,
    },
  ] satisfies NavigationLink[];
}

export const navLinks = createNavLinks(DEFAULT_APPLICATION_KEY);
