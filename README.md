# Reflexion

💎 Preact and React components to build layouts based on the CSS Flexbox model.

### Features

- Provides a simple abstraction of the CSS Flexbox model
- Follows the Figma auto-layout model with similar properties
- Sets all necessary Flexbox parameters to enable scrolling
- Works with Preact and React, through an entry point for each

## Usage

The components are exported through an ES6 module, with an entry point for each JSX library:

```js
// With Preact
import { Flex } from "reflexion";
// With React
import { Flex } from "reflexion/react";
```

Both entry points export the same components, tools, and types. The examples below use Preact: with React, import from `reflexion/react` instead.

The `Flex` component uses CSS definitions that must be imported in order to work appropriately, whichever the JSX library:

```css
@import "reflexion/dist/main.css";
```

> [!NOTE]
> The CSS definitions use the `:has` pseudo-class, which is not supported on FireFox. To bypass this limitation, when using FireFox, `Flex` introspects its children with JavaScript code, which can have a slight performance impact.

With React Server Components, the components are client components: their modules start with the `"use client"` directive.

### Quick start

```tsx
import { Flex } from "reflexion";

function Main() {
  return (
    <Flex width="fill" height="fill">
      <Flex direction="vertical" gap={8}>
        <Flex>Toolbar</Flex>
        <Flex direction="vertical" height="fill" scroll>
          Main view
        </Flex>
        <Flex>Footer</Flex>
      </Flex>
    </Flex>
  );
}
```

## Installation

Install with the [Node Package Manager](https://www.npmjs.com/package/reflexion), along with the JSX library of the app:

```bash
# With Preact
npm install reflexion preact
# With React
npm install reflexion react
```

Preact and React are optional peer dependencies, without upper bound: Reflexion works with Preact 11 or later, and with React 19 or later, the first versions that pass `ref` to function components as a regular prop. With TypeScript, React apps also need `@types/react` 19 or later.

## Development

Set up the project with:

- `nvm install`
- `npm install`
- Install the Oxc extension in your editor to format and fix files on save: the recommended extensions in VS Code, or [Oxc](https://zed.dev/extensions/oxc) in Zed

The demo app runs with either JSX library:

```bash
# With Preact
npm run dev
# With React
npm run dev:react
```

The browser tests use [Playwright](https://playwright.dev), whose Chromium build must be installed once with `npx playwright install chromium`:

```bash
# Tests the demo with each JSX library
npm run test:browser
# Tests the packed package in a Preact app and in a React app
npm run test:package
```

## Documentation

Documentation is generated [here](doc/README.md).
