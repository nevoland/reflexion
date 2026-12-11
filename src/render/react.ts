import { type ReactNode, StrictMode, createElement } from "react";
import { createRoot } from "react-dom/client";

/**
 * Renders the `element` into the `node` with React, in strict mode.
 *
 * @param element The element to render.
 * @param node The node to render into.
 */
export function mount(element: ReactNode, node: HTMLElement) {
  createRoot(node).render(createElement(StrictMode, null, element));
}
