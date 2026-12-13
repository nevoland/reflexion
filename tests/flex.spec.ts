/* global document, window */

import { test as base, expect } from "@playwright/test";

/**
 * Runs against the demo (`playwright.config.ts`) and against the fixture apps that use the packed package (`playwright.package.config.ts`).
 * Both render a vertical `Flex` as a `section`, with the `flex` test identifier, the `b` class name, a width of 220 pixels, and a gap of 8 pixels.
 * It holds a header of 100 pixels high, with the `flex-header` test identifier, and a scrolling body that fills the remaining height, with the `flex-body` test identifier.
 * Both also expose the ref object they give that `Flex` as `window.flexRef`.
 */
const FLEX = '[data-testid="flex"]';
const HEADER = '[data-testid="flex-header"]';
const BODY = '[data-testid="flex-body"]';

const GAP = 8;

type Fixtures = {
  /**
   * Errors and warnings that the page logs, which must remain empty.
   */
  messageList: string[];
};

type FlexRefWindow = {
  flexRef?: { current: unknown };
};

const test = base.extend<Fixtures>({
  messageList: [
    async ({ page }, use) => {
      const messageList: string[] = [];
      page.on("console", (message) => {
        const type = message.type();
        const { url } = message.location();
        // Ignores the icon that browsers request by default, which the pages do not provide
        if (
          (type === "error" || type === "warning") &&
          !url.endsWith("/favicon.ico")
        ) {
          messageList.push(`${type}: ${message.text()} (${url})`);
        }
      });
      page.on("pageerror", (error) => {
        messageList.push(`uncaught: ${error.message}`);
      });
      await use(messageList);
    },
    { auto: true },
  ],
});

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(FLEX)).toBeVisible();
});

test.afterEach(({ messageList }) => {
  expect(messageList).toEqual([]);
});

test("renders with the JSX library of the project", async ({
  page,
}, testInfo) => {
  const isReact = await page.evaluate(() =>
    Object.keys(document.getElementById("app") ?? {}).some((key) =>
      key.startsWith("__reactContainer$"),
    ),
  );
  expect(isReact).toBe(testInfo.project.metadata.library === "react");
});

test("renders the given component with its own classes next to a custom class name", async ({
  page,
}) => {
  const flex = page.locator(FLEX);
  await expect(flex).toHaveJSProperty("tagName", "SECTION");
  await expect(flex).toContainClass("Flex Flex-vertical b");
});

test("forwards its ref to its root element", async ({ page }) => {
  await expect
    .poll(() =>
      page.evaluate(
        (selector) =>
          (window as FlexRefWindow).flexRef?.current ===
          document.querySelector(selector),
        FLEX,
      ),
    )
    .toBe(true);
});

test("lays out its children in the given direction", async ({ page }) => {
  const flex = page.locator(FLEX);
  await expect(flex).toHaveCSS("display", "flex");
  await expect(flex).toHaveCSS("flex-direction", "column");
});

test("adds the pixel unit to numeric lengths", async ({ page }) => {
  // Browsers ignore lengths without a unit, so these would fall back to their defaults
  await expect(page.locator(FLEX)).toHaveCSS("width", "220px");
  await expect(page.locator(FLEX)).toHaveCSS("row-gap", `${GAP}px`);
  await expect(page.locator(HEADER)).toHaveCSS("height", "100px");
});

test("fills the remaining height with a child set to fill", async ({
  page,
}) => {
  const flexBox = await page.locator(FLEX).boundingBox();
  const headerBox = await page.locator(HEADER).boundingBox();
  const bodyBox = await page.locator(BODY).boundingBox();
  if (flexBox == null || headerBox == null || bodyBox == null) {
    throw new Error("The elements are not rendered");
  }
  expect(bodyBox.height).toBeCloseTo(
    flexBox.height - headerBox.height - GAP,
    0,
  );
  expect(bodyBox.width).toBeCloseTo(flexBox.width, 0);
});

test("scrolls the content of a child set to scroll, within its bounds", async ({
  page,
}) => {
  const body = page.locator(BODY);
  await expect(body).toHaveCSS("overflow-y", "auto");
  // The style sheet hides the overflow of a parent of a scrolling child, so that the child keeps its size
  await expect(page.locator(FLEX)).toHaveCSS("overflow-y", "hidden");
  await body.hover();
  await page.mouse.wheel(0, 200);
  await expect
    .poll(() => body.evaluate((node) => node.scrollTop))
    .toBeGreaterThan(0);
});
