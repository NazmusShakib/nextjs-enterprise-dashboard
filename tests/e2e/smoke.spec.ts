import { expect, test, type Page } from "@playwright/test";

const runtimeErrorPatterns = [
  /hydration failed/i,
  /didn't match the client/i,
  /error while hydrating/i,
  /maximum update depth exceeded/i,
];

function trackRuntimeErrors(page: Page) {
  const runtimeErrors: string[] = [];

  const collect = (source: string, message: string) => {
    if (!runtimeErrorPatterns.some((pattern) => pattern.test(message))) {
      return;
    }

    runtimeErrors.push(`${source}: ${message}`);
  };

  page.on("console", (event) => {
    if (event.type() !== "error" && event.type() !== "warning") {
      return;
    }

    collect(`console.${event.type()}`, event.text());
  });

  page.on("pageerror", (error) => {
    collect("pageerror", error.message);
  });

  return runtimeErrors;
}

async function expectNoRuntimeErrors(page: Page, runtimeErrors: string[]) {
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(150);
  expect(runtimeErrors, runtimeErrors.join("\n")).toHaveLength(0);
}

test("dashboard route renders shell and key nav actions", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);

  await page.goto("/apps/ticket/dashboard");

  await expect(page).toHaveURL(/\/apps\/ticket\/dashboard$/);
  await expect(page.getByText("Sales Overview")).toBeVisible();
  await expect(page.getByRole("link", { name: "Signin" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Signup" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open settings" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open notifications" })).toBeVisible();
  await expectNoRuntimeErrors(page, runtimeErrors);
});

test("zustand demo route renders global state panel", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);

  await page.goto("/apps/ticket/zustand-demo");

  await expect(page).toHaveURL(/\/apps\/ticket\/zustand-demo$/);
  await expect(page.getByRole("heading", { name: "Zustand Demo", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Zustand Demo" })).toBeVisible();

  const counterValue = page.getByTestId("zustand-counter");
  await expect(counterValue).toBeVisible();
  await expect(counterValue).toHaveText("0");

  await expectNoRuntimeErrors(page, runtimeErrors);
});

test("api demo route renders reusable api skeleton", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);

  await page.goto("/apps/ticket/api-demo");

  await expect(page).toHaveURL(/\/apps\/ticket\/api-demo$/);
  await expect(page.getByRole("heading", { name: "API Client Demo", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "API Demo" })).toBeVisible();
  await expect(page.getByTestId("api-demo-response")).toBeVisible();

  await expectNoRuntimeErrors(page, runtimeErrors);
});

test("signin route does not render dashboard sidebar", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);

  await page.goto("/signin");

  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.getByText("Nice to see you!")).toBeVisible();
  await expect(page.getByRole("button", { name: "SIGN IN" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Signin" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Signup" })).toHaveCount(0);
  await expectNoRuntimeErrors(page, runtimeErrors);
});

test("signup route does not render dashboard sidebar", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);

  await page.goto("/signup");

  await expect(page).toHaveURL(/\/signup$/);
  await expect(page.getByText("Welcome!")).toBeVisible();
  await expect(page.getByRole("button", { name: "SIGN UP" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Signin" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Signup" })).toHaveCount(0);
  await expectNoRuntimeErrors(page, runtimeErrors);
});

test("401 route renders unauthorized page", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);

  await page.goto("/401");

  await expect(page).toHaveURL(/\/401$/);
  await expect(page.getByText("401")).toBeVisible();
  await expect(page.getByText("Unauthorized Access")).toBeVisible();
  await expect(page.getByRole("link", { name: "Sign In" })).toBeVisible();
  await expectNoRuntimeErrors(page, runtimeErrors);
});

test("501 route renders not implemented page", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);

  await page.goto("/501");

  await expect(page).toHaveURL(/\/501$/);
  await expect(page.getByText("501")).toBeVisible();
  await expect(page.getByText("Feature Not Implemented")).toBeVisible();
  await expect(page.getByRole("link", { name: "Back To Dashboard" })).toBeVisible();
  await expectNoRuntimeErrors(page, runtimeErrors);
});

test("unknown route renders 404 page", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);

  await page.goto("/unknown-route-page");

  await expect(page).toHaveURL(/\/unknown-route-page$/);
  await expect(page.getByText("404")).toBeVisible();
  await expect(page.getByText("Page Not Found")).toBeVisible();
  await expect(page.getByRole("link", { name: "Go To Dashboard" })).toBeVisible();
  await expectNoRuntimeErrors(page, runtimeErrors);
});

test("dashboard route restores selected application from localStorage", async ({ page }) => {
  const runtimeErrors = trackRuntimeErrors(page);
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/apps\/ticket\/dashboard$/);
  await page.getByRole("button", { name: "Toggle Applications" }).click();
  await page.getByRole("link", { name: "CRM" }).click();
  await expect(page).toHaveURL(/\/apps\/crm\/dashboard$/);
  await expect(page.getByRole("heading", { name: "CRM Dashboard", exact: true })).toBeVisible();
  await page.waitForFunction(
    () => window.localStorage.getItem("vision-ui-selected-app") === "crm"
  );

  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/apps\/crm\/dashboard$/);
  await expect(page.getByRole("heading", { name: "CRM Dashboard", exact: true })).toBeVisible();
  await expectNoRuntimeErrors(page, runtimeErrors);
});
