import type { AllHTMLAttributes } from "preact";

export type { CSSProperties, Ref, VNode as Element } from "preact";

export type HTMLAttributes<Target extends EventTarget = EventTarget> =
  AllHTMLAttributes<Target>;
