import { expect, test } from "vitest";

import { flex } from "./flex.js";

test("adds the pixel unit to numeric lengths", () => {
  expect(
    flex(
      undefined,
      false,
      undefined,
      undefined,
      8,
      220,
      100,
      "50%",
      300,
      "fill",
      "hug",
    ),
  ).toMatchObject({
    gap: "8px",
    height: "300px",
    maxHeight: "fit-content",
    maxWidth: "50%",
    minHeight: "100%",
    minWidth: "100px",
    width: "220px",
  });
});
