<div align="center">

# ⚛️ React Component Boilerplate

**Build, preview, test, and ship reusable React components.**

A lightweight TypeScript library starter powered by Vite, Histoire, Vitest, and Oxc.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Histoire](https://img.shields.io/badge/Histoire-1.0_beta-10B981?style=flat-square)](https://histoire.dev/)
[![Oxc](https://img.shields.io/badge/Oxc-Lint_%26_Format-0B5CFF?style=flat-square)](https://oxc.rs/)

[Quick start](#quick-start) · [Toolchain](#toolchain) · [Commands](#commands) · [Library build](#library-build)

</div>

## Quick start

**1. Create your project**

```bash
npx degit MatanelGordon/react-component-boilerplate my-components
cd my-components
git init
npm install
```

**2. Start developing**

```bash
npm start
```

Open the URL printed in your terminal to explore the example Button in Histoire.

> [!NOTE]
> Use Node.js 22.13+ (22.x), Node 24.x (recommended), or Node 26+. Histoire's React integration is currently in beta.

## Toolchain

| Tool                               | What it does                                               |
| ---------------------------------- | ---------------------------------------------------------- |
| **Vite**                           | Fast development and optimized ES module library builds    |
| **Histoire**                       | Interactive component stories, variants, and documentation |
| **Vitest + React Testing Library** | Component tests with watch mode and an interactive UI      |
| **Oxlint + Oxfmt**                 | Fast linting and consistent formatting                     |
| **SCSS + CSS Modules**             | Scoped styles, with PostCSS and Autoprefixer               |
| **Stylelint**                      | Stylesheet linting                                         |
| **Husky + lint-staged**            | Automated Git checks and formatting before commits         |

## Component stories

Create a `*.story.tsx` file next to any component using Histoire's React `Story` and `Variant` components.

The included [Button story](src/components/Button/Button.story.tsx) demonstrates two variants and interactive controls for its label, size, mode, and colors. Add an adjacent `*.story.md` file to document your component.

```text
src/
├── components/
│   └── Button/
│       ├── Button.tsx
│       ├── Button.module.scss
│       ├── Button.story.tsx
│       ├── Button.story.md
│       ├── utils.ts
│       └── index.ts
├── global.d.ts
├── index.test.tsx
└── index.ts
```

## Commands

### Development and builds

| Command                           | Purpose                                                     |
| --------------------------------- | ----------------------------------------------------------- |
| `npm start` / `npm run story:dev` | Open the Histoire component explorer                        |
| `npm run story:build`             | Build the static component explorer                         |
| `npm run story:preview`           | Preview the static explorer                                 |
| `npm run build`                   | Build the library and TypeScript declarations               |
| `npm run build:watch`             | Rebuild the library and declarations as source files change |

### Testing and code quality

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm test`             | Run unit tests                           |
| `npm run test:dev`     | Run tests in watch mode                  |
| `npm run test:ui`      | Open the Vitest UI                       |
| `npm run check`        | Type-check source files                  |
| `npm run lint`         | Check JavaScript, TypeScript, and styles |
| `npm run lint:fix`     | Apply lint fixes                         |
| `npm run format`       | Format supported files                   |
| `npm run format:check` | Check formatting                         |

## Library build

```bash
npm run build
```

The output is ready to package and distribute.

| Build output      | Description                        |
| ----------------- | ---------------------------------- |
| `dist/index.js`   | ES module bundle                   |
| `dist/index.css`  | Component styles                   |
| `dist/index.d.ts` | TypeScript declaration entry point |

React is kept external as a peer dependency. JSX uses the classic runtime for React 16.14–19 compatibility. Use explicit `.js` extensions for relative imports in library source so the emitted ESM declarations work in Node-based TypeScript consumers.

Consumers import the stylesheet alongside the components.

```tsx
import { Button } from 'react-component-boilerplate';
import 'react-component-boilerplate/style.css';
```

## Configuration

The shared Vite configuration powers the component explorer, tests, and library build.

| File                                           | Configure                       |
| ---------------------------------------------- | ------------------------------- |
| [`vite.config.ts`](vite.config.ts)             | Shared Vite and Vitest settings |
| [`vite.lib.config.ts`](vite.lib.config.ts)     | Library bundling and externals  |
| [`histoire.config.ts`](histoire.config.ts)     | Component explorer              |
| [`.oxlintrc.json`](.oxlintrc.json)             | Lint rules                      |
| [`.oxfmtrc.json`](.oxfmtrc.json)               | Formatting preferences          |
| [`postcss.config.cjs`](postcss.config.cjs)     | PostCSS plugins                 |
| [`stylelint.config.cjs`](stylelint.config.cjs) | Stylesheet lint rules           |

<details>
<summary><strong>Switching CSS preprocessors</strong></summary>

SCSS and CSS Modules work out of the box.

- **Indented Sass** — Rename `.scss` files to `.sass` and update their imports and Stylelint configuration.
- **Less** — Install `less`, rename styles to `.less`, and configure the corresponding Stylelint syntax.

</details>

<details>
<summary><strong>Monorepo integration</strong></summary>

Place the boilerplate under a workspace package such as `packages/components` in a Turborepo or package-based Nx repository.

</details>
