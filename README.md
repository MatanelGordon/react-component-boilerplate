# React Component Boilerplate

A boilerplate for building React component libraries with TypeScript, Vite, and Histoire.

- Vite for library builds and component development
- Histoire for interactive component stories
- Vitest and React Testing Library
- Oxlint and Oxfmt for linting and formatting
- SCSS, CSS Modules, PostCSS, Autoprefixer, and Stylelint
- Husky and lint-staged for Git hooks

## Getting started

Use Node.js 22.12+ or Node 24+ (recommended).

```bash
npx degit MatanelGordon/react-component-boilerplate my-components
cd my-components
npm install
npm start
```

## Commands

| Command                            | Purpose                                                              |
| ---------------------------------- | -------------------------------------------------------------------- |
| `npm start` or `npm run story:dev` | Develop components in Histoire                                       |
| `npm run story:build`              | Build the static component explorer                                  |
| `npm run story:preview`            | Preview the static explorer                                          |
| `npm run build`                    | Build the library and TypeScript declarations                        |
| `npm run build:watch`              | Rebuild the library bundle and declarations when source files change |
| `npm run check`                    | Type-check source files                                              |
| `npm test`                         | Run unit tests                                                       |
| `npm run test:dev`                 | Run tests in watch mode                                              |
| `npm run test:ui`                  | Open Vitest's interactive UI                                         |
| `npm run lint`                     | Check JavaScript, TypeScript, and styles                             |
| `npm run lint:fix`                 | Apply lint fixes                                                     |
| `npm run format`                   | Format supported files                                               |
| `npm run format:check`             | Check file formatting                                                |

## Component stories

Create a `*.story.tsx` file next to your component and use Histoire's React `Story` and `Variant` components. See the Button example for interactive controls and variants. An adjacent `*.story.md` file provides documentation.

## Library build

Vite emits an ES module at `dist/index.js` and a stylesheet at `dist/index.css`. TypeScript emits declarations into `dist/`. React remains an external peer dependency.

Consumers import the stylesheet alongside the components:

```tsx
import { Button } from 'react-component-boilerplate';
import 'react-component-boilerplate/style.css';
```

The shared Vite configuration is used by the component explorer, tests, and library build.

## CSS preprocessors

SCSS and CSS Modules work out of the box. Configure shared CSS options in `vite.config.ts`, PostCSS plugins in `postcss.config.cjs`, and style rules in `stylelint.config.cjs`.

To use indented Sass, rename `.scss` files to `.sass` and update their imports and style lint configuration. For Less, install `less`, rename styles to `.less`, and configure the corresponding Stylelint syntax.

## Monorepo integration

Place this boilerplate under a workspace package (for example, `packages/components`) in a Turborepo or package-based Nx repository.
