import type {
  AllHTMLAttributes,
  TargetedMouseEvent,
  TargetedUIEvent,
} from "preact";

export type {
  AnyComponent as Component,
  ComponentChild,
  ComponentChildren,
  CSSProperties,
  Ref,
  VNode as Element,
} from "preact";
export type { Dispatch, StateUpdater } from "preact/hooks";
export type { Name, NevoProps, ValueMutator } from "realue";

export type HTMLAttributes<Target extends EventTarget = EventTarget> =
  AllHTMLAttributes<Target>;

export type MouseEvent<Target extends EventTarget> = TargetedMouseEvent<Target>;

export type UIEvent<Target extends EventTarget> = TargetedUIEvent<Target>;
