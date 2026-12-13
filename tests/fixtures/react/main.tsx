/* global document */

import { StrictMode, createRef } from "react";
import { createRoot } from "react-dom/client";
import { Flex } from "reflexion/react";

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

const flexRef = createRef<HTMLElement>();
// Lets the browser tests check that `Flex` forwards its ref to its root element
(globalThis as { flexRef?: unknown }).flexRef = flexRef;

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <Flex
      Component="section"
      className="b"
      data-testid="flex"
      direction="vertical"
      gap={8}
      height={300}
      ref={flexRef}
      width={220}
    >
      <Flex data-testid="flex-header" height={100} width="fill">
        Header
      </Flex>
      <Flex data-testid="flex-body" height="fill" scroll width="fill">
        <div style={{ height: "3000px", width: "600px" }}>Content</div>
      </Flex>
    </Flex>
  </StrictMode>,
);
