/* global document, window */

import { type Page, test as base, expect } from "@playwright/test";

/**
 * Runs against the demo (`playwright.config.ts`) and against the fixture apps that use the packed package (`playwright.package.config.ts`).
 * Both render a `Scroll` with the `text-scroll` test identifier and the `b` class name, around a content of 600 by 3000 pixels.
 * Both also expose the ref object they give that `Scroll` as `window.scrollRef`.
 */
const SCROLL = '[data-testid="text-scroll"]';

type Fixtures = {
  /**
   * Errors and warnings that the page logs, which must remain empty.
   */
  messageList: string[];
};

type WheelEventWindow = {
  lastWheelEvent?: WheelEvent;
};

type ScrollRefWindow = {
  scrollRef?: { current: unknown };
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

function getContentScrollTop(page: Page) {
  return page
    .locator(`${SCROLL} .Scroll-content`)
    .evaluate((node) => node.scrollTop);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(SCROLL)).toBeVisible();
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

test("shows both scroll bars when the content overflows", async ({ page }) => {
  await expect(page.locator(`${SCROLL} .ScrollBar`)).toHaveCount(2);
});

test("keeps its own class next to a custom class name", async ({ page }) => {
  const scroll = page.locator(SCROLL);
  await expect(scroll).toHaveClass(/(^|\s)Scroll(\s|$)/);
  await expect(scroll).toHaveClass(/(^|\s)b(\s|$)/);
});

test("scrolls the content with the wheel and prevents the default scrolling", async ({
  page,
}) => {
  await page.evaluate(() => {
    window.addEventListener(
      "wheel",
      (event) => {
        // Keeps the event to check, once handled, that its default action was prevented, which a passive listener cannot do
        (window as WheelEventWindow).lastWheelEvent = event;
      },
      { capture: true, passive: true },
    );
  });
  await page.locator(SCROLL).hover();
  await page.mouse.wheel(0, 200);
  await expect.poll(() => getContentScrollTop(page)).toBeGreaterThan(0);
  expect(
    await page.evaluate(
      () => (window as WheelEventWindow).lastWheelEvent?.defaultPrevented,
    ),
  ).toBe(true);
});

test("scrolls the content when dragging the vertical knob", async ({
  page,
}) => {
  const box = await page
    .locator(`${SCROLL} .ScrollBar.Flex-vertical > .Flex`)
    .boundingBox();
  if (box == null) {
    throw new Error("The vertical knob is not rendered");
  }
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 100, { steps: 5 });
  await page.mouse.up();
  await expect.poll(() => getContentScrollTop(page)).toBeGreaterThan(0);
});

test("forwards its ref to its root element", async ({ page }) => {
  await expect
    .poll(() =>
      page.evaluate(
        (selector) =>
          (window as ScrollRefWindow).scrollRef?.current ===
          document.querySelector(selector),
        SCROLL,
      ),
    )
    .toBe(true);
});

test("sizes the vertical knob and moves it as the content scrolls", async ({
  page,
}) => {
  const knob = page.locator(`${SCROLL} .ScrollBar.Flex-vertical > .Flex`);
  // Reads the inline styles, which browsers leave empty when a length has no unit
  await expect
    .poll(() => knob.evaluate((node) => node.style.height))
    .toMatch(/px$/);
  await page.locator(SCROLL).hover();
  await page.mouse.wheel(0, 200);
  await expect
    .poll(() => knob.evaluate((node) => parseFloat(node.style.marginTop)))
    .toBeGreaterThan(0);
});
