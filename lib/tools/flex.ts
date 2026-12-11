import type { CSSProperties } from "../dependencies/types";
import type { Dimension, Direction, Gap, Location } from "../types";

import { adjustGap } from "./adjustGap.js";
import { alignFlex } from "./alignFlex.js";
import { flexDirection } from "./flexDirection.js";

export function flex(
  direction: Direction | undefined,
  wrap: boolean,
  align: Location | undefined,
  overflow: "hidden" | "auto" | undefined,
  gap: Gap | undefined,
  width?: Dimension,
  minWidth?: Dimension,
  maxWidth?: Dimension,
  height?: Dimension,
  minHeight?: Dimension,
  maxHeight?: Dimension,
  noShrink?: true | undefined,
): CSSProperties {
  return {
    ...adjustGap(
      align === undefined || direction === undefined
        ? null
        : alignFlex(align, direction),
      gap,
    ),
    display: direction === undefined ? undefined : "flex",
    flexDirection:
      direction === undefined ? undefined : flexDirection(direction),
    flexWrap: wrap ? "wrap" : "nowrap",
    flexShrink: noShrink ? 0 : undefined,
    overflow,
    width:
      width === "fill"
        ? undefined
        : width === "hug"
          ? "fit-content"
          : cssLength(width),
    minWidth: sizeFromDimension(minWidth),
    maxWidth: sizeFromDimension(maxWidth),
    height:
      height === "fill"
        ? undefined
        : height === "hug"
          ? "fit-content"
          : cssLength(height),
    minHeight: sizeFromDimension(minHeight),
    maxHeight: sizeFromDimension(maxHeight),
  };
}

function sizeFromDimension(value: Dimension | undefined) {
  return value === "fill"
    ? "100%"
    : value === "hug"
      ? "fit-content"
      : cssLength(value);
}

/**
 * Adds the pixel unit to a number, because Preact 11 only adds it to numeric style values through `preact/compat`.
 */
function cssLength(value: number | string | undefined) {
  return typeof value === "number" ? `${value}px` : value;
}
