/* global document */

import { App } from "./App.tsx";
import { observeDarkMode } from "./tools.ts";

import { mount } from "#render";

import "./main.css";

observeDarkMode((isDark) => {
  document.body.classList[isDark ? "add" : "remove"]("dark");
});

mount(<App />, document.getElementById("app")!);
