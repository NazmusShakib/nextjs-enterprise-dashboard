export const APPLICATION_KEYS = ["ticket", "crm", "subscription"] as const;

export type ApplicationKey = (typeof APPLICATION_KEYS)[number];

export const DEFAULT_APPLICATION_KEY: ApplicationKey = "ticket";

export type AppScopedSection = "dashboard" | "blank" | "blank-two" | "zustand-demo" | "api-demo";

export const APP_SCOPED_SECTIONS = [
  "dashboard",
  "blank",
  "blank-two",
  "zustand-demo",
  "api-demo",
] as const satisfies readonly AppScopedSection[];

const APP_SCOPED_SECTION_SET = new Set<string>(APP_SCOPED_SECTIONS);
const APPLICATION_KEY_SET = new Set<string>(APPLICATION_KEYS);

export function isApplicationKey(value: string): value is ApplicationKey {
  return APPLICATION_KEY_SET.has(value);
}

export function parseApplicationKeyFromPath(pathname: string): ApplicationKey | null {
  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] !== "apps" || !segments[1]) {
    return null;
  }

  return isApplicationKey(segments[1]) ? segments[1] : null;
}

export function parseApplicationKeyFromHref(href: string): ApplicationKey | null {
  return parseApplicationKeyFromPath(href);
}

export function isAppScopedSection(section: string): section is AppScopedSection {
  return APP_SCOPED_SECTION_SET.has(section);
}

export function buildAppScopedPath(appKey: ApplicationKey, section: AppScopedSection) {
  return `/apps/${appKey}/${section}`;
}
