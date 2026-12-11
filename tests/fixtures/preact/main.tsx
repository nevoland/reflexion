/* global document */

import { createRef, render } from "preact";
import { Flex, Scroll } from "reflexion";

import "reflexion/dist/main.css";
import "../fixture.css";

/**
 * Fails the type check if the published types degraded to `any`, which happens when they import a module that does not resolve.
 *
 * @returns An element that is never rendered.
 */
export function checkTypes() {
  // @ts-expect-error The direction is unknown
  return <Flex direction="diagonal" />;
}

const scrollRef = createRef<HTMLDivElement>();
// Lets the browser tests check that `Scroll` forwards its ref to its root element
(globalThis as { scrollRef?: unknown }).scrollRef = scrollRef;

render(
  <Scroll
    className="b"
    data-testid="text-scroll"
    height={300}
    ref={scrollRef}
    width={220}
  >
    <div style={{ height: "3000px", width: "600px" }}>Content</div>
  </Scroll>,
  document.getElementById("app")!,
);
