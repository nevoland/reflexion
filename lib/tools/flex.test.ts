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
    width: "220px",
    minWidth: "100px",
    maxWidth: "50%",
    height: "300px",
    minHeight: "100%",
    maxHeight: "fit-content",
  });
});
