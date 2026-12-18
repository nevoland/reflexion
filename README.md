# Reflexion

💎 Preact and React components to build layouts based on the CSS Flexbox model.

### Features

- Provides a simple abstraction of the CSS Flexbox model
- Follows the Figma auto-layout model with similar properties
- Sets all necessary Flexbox parameters to enable scrolling
- Works with Preact and React, through an entry point for each

## Demo

The demo is published on GitHub Pages at [nevoland.github.io/reflexion](https://nevoland.github.io/reflexion/).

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

## Documentation

Documentation is generated [here](doc/README.md).

## Repository variables

The workflows read these variables:

- `BOT_CLIENT_ID`: Client identifier of the `nevoland` GitHub App, stored with its `BOT_PRIVATE_KEY` secret by `setup-github --bots` (see [Bots](https://github.com/nevoland/setup-github#bots)). Without it, Dependabot updates don't merge on their own, "Update Node" doesn't run, and releases use the workflow's token.
- `PACKAGE_REGISTRY`: Address of the registry that releases publish the package to: `https://registry.npmjs.org`. Unset by default, which turns [releases](CONTRIBUTING.md#automatic-release) off. Releases also need the `NPM_TOKEN` secret, unless "Publish release" is a trusted publisher of the package (see [Repository setup](CONTRIBUTING.md#repository-setup)).

Set `PACKAGE_REGISTRY` in the [`variables`](https://github.com/nevoland/setup-github#repository-settings) of `.github/repository-settings.json`, then run `npm run setup:github`: it deletes the repository variables that the file doesn't list, apart from the credentials of bots.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) describes how to set up, test and release this project, and the conventions its code follows.
