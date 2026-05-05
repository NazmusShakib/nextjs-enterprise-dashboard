import { describe, expect, it } from "vitest";
import {
  createNavLinks,
  navLinks,
  type NavigationLink,
} from "../../features/navigation/nav-links";

function collectHrefs(items: NavigationLink[]): string[] {
  return items.flatMap((item) => [
    ...(item.href ? [item.href] : []),
    ...(item.children ? collectHrefs(item.children) : []),
  ]);
}

describe("nav links", () => {
  it("contains the primary application routes", () => {
    const hrefs = collectHrefs(navLinks);
    expect(hrefs).toEqual([
      "/apps/ticket/dashboard",
      "/apps/crm/dashboard",
      "/apps/subscription/dashboard",
      "/apps/ticket/dashboard",
      "/apps/ticket/blank",
      "/apps/ticket/blank-two",
      "/apps/ticket/zustand-demo",
      "/apps/ticket/api-demo",
      "/404",
      "/401",
      "/501",
      "/apps/ticket/blank-two",
      "/signin",
      "/signup",
    ]);
  });

  it("uses unique route targets", () => {
    const hrefs = collectHrefs(navLinks);
    const uniqueExpected = [
      "/apps/ticket/dashboard",
      "/apps/crm/dashboard",
      "/apps/subscription/dashboard",
      "/apps/ticket/blank",
      "/apps/ticket/blank-two",
      "/apps/ticket/zustand-demo",
      "/apps/ticket/api-demo",
      "/404",
      "/401",
      "/501",
      "/signin",
      "/signup",
    ];
    expect(Array.from(new Set(hrefs))).toEqual(uniqueExpected);
  });

  it("includes error pages menu chain up to 3 levels", () => {
    const errorPages = navLinks.find((item) => item.label === "Error Pages") as NavigationLink | undefined;
    const httpStatus = errorPages?.children?.[0] as NavigationLink | undefined;

    expect(httpStatus?.label).toBe("HTTP Status");
    expect(httpStatus?.children?.map((item: NavigationLink) => item.href)).toEqual([
      "/404",
      "/401",
      "/501",
    ]);
  });

  it("builds scoped links for selected application", () => {
    const crmLinks = createNavLinks("crm");
    const hrefs = collectHrefs(crmLinks);

    expect(hrefs).toContain("/apps/crm/dashboard");
    expect(hrefs).toContain("/apps/crm/blank");
    expect(hrefs).toContain("/apps/crm/blank-two");
    expect(hrefs).toContain("/apps/crm/zustand-demo");
    expect(hrefs).toContain("/apps/crm/api-demo");
  });
});
