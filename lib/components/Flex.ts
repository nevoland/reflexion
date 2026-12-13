"use client";

import { getGlobal } from "@nevoland/get-global";
import { clsx } from "clsx";

import { createElement, toChildArray } from "../dependencies.js";
import type { Element, HTMLAttributes } from "../dependencies/types";
import { flex } from "../tools/flex.js";
import { merge } from "../tools/merge.js";
import type { ElementFromTag, FlexProps, FlexableComponent } from "../types";

const IS_FIREFOX = /Gecko\/\d/i.test(getGlobal().navigator?.userAgent ?? "");

/**
 * Creates an intrinsic element with abstracted CSS Flexbox properties.
 */
function Flex<C extends FlexableComponent>(
  props: FlexProps<C> & { Component: C } & Omit<
      HTMLAttributes<ElementFromTag<C>>,
      keyof FlexProps<C>
    >,
): Element;
function Flex(
  props: FlexProps<"div"> &
    Omit<HTMLAttributes<HTMLDivElement>, keyof FlexProps<"div">>,
): Element;
function Flex<C extends FlexableComponent>({
  Component = "div",
  class: classValue,
  className,
  style,
  children,
  direction,
  align,
  wrap = false,
  scroll = false,
  overflow = (scroll
    ? "auto"
    : IS_FIREFOX &&
        (direction !== undefined || align !== undefined) &&
        toChildArray(children).some(
          (child) =>
            (child as Element)?.type === Flex &&
            (child as { props?: { scroll?: boolean } }).props?.scroll === true,
        )
      ? "hidden"
      : undefined) as FlexProps<any>["overflow"],
  gap,
  width,
  minWidth,
  maxWidth,
  height,
  minHeight,
  maxHeight,
  noShrink,
  ref,
  ...props
}:
  | (FlexProps<C> & Omit<HTMLAttributes<ElementFromTag<C>>, keyof FlexProps<C>>)
  | (FlexProps<"div"> &
      Omit<HTMLAttributes<ElementFromTag<"div">>, keyof FlexProps<"div">>)) {
  const currentDirection =
    direction ?? (align === undefined ? undefined : "horizontal");
  const currentAlign =
    align ?? (direction !== undefined ? "top-left" : undefined);
  return createElement(
    Component,
    {
      className: clsx(
        "Flex",
        width === "fill" && "Flex-width-fill",
        height === "fill" && "Flex-height-fill",
        currentDirection && `Flex-${currentDirection}`,
        scroll && "Flex-scroll",
        classValue,
        className,
      ),
      ref,
      style: merge(
        flex(
          currentDirection,
          wrap,
          currentAlign,
          overflow,
          gap,
          width,
          minWidth,
          maxWidth,
          height,
          minHeight,
          maxHeight,
          noShrink,
        ),
        style,
      ),
      ...props,
    } as any,
    children,
  );
}

export { Flex };
