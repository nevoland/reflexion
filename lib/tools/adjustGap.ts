import type { Gap } from "../types";

export function adjustGap(style: object | null, gap: Gap | undefined) {
  if (gap === undefined) {
    return style;
  }
  if (gap === "auto") {
    return {
      ...style,
      justifyContent: "space-between",
    };
  }
  return {
    ...style,
    // Adds the pixel unit to numbers, because Preact 11 only does it through `preact/compat`
    gap: typeof gap === "number" ? `${gap}px` : gap,
  };
}
