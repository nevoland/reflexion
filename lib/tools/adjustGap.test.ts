import { expect, test } from "vitest";

import { adjustGap } from "./adjustGap.js";

test("adjusts gap", () => {
  expect(adjustGap(null, undefined)).toBeNull();
});

test("adds the pixel unit to a numeric gap", () => {
  expect(adjustGap(null, 8)).toEqual({ gap: "8px" });
  expect(adjustGap(null, "1em")).toEqual({ gap: "1em" });
});
