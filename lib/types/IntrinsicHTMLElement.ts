import type { HTMLAttributes } from "../dependencies/types";

export type IntrinsicHTMLElement = {
  [Tag in keyof HTMLElementTagNameMap]: HTMLAttributes<
    HTMLElementTagNameMap[Tag]
  >;
};
