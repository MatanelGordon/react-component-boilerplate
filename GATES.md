# Gates: modern toolchain

- [x] Vite library build emits JavaScript, styles, and declarations
      CHECK: npm run build && test -s dist/index.js && test -s dist/index.d.ts && test -s dist/index.css && test -s dist/index.css.d.ts && npm exec -- tsc --module NodeNext --moduleResolution NodeNext --strict --noUncheckedSideEffectImports --noEmit tests/package-types.ts
- [x] Packed library uses a JSX runtime compatible with older React peers
      CHECK: node --input-type=module -e "import { readFileSync } from 'node:fs'; if (readFileSync('dist/index.js', 'utf8').includes('react/jsx-runtime')) process.exit(1); const { Button } = await import('./dist/index.js'); if (typeof Button !== 'function') process.exit(1)"
- [x] Vitest discovers and passes component tests inside and outside src
      CHECK: npm exec -- vitest list --filesOnly | rg "tests/Button.test.tsx" && npm test
- [x] TypeScript and lint rules pass
      CHECK: npm run check && npm run lint
- [x] Formatter accepts the files
      CHECK: npm run format:check
- [x] Histoire builds the migrated React stories
      CHECK: npm run story:build && test -s .histoire/dist/index.html
- [x] Removed tooling has no active references
      CHECK: ! rg -i 'storybook|webpack|prettier|eslint' --glob '!GATES.md' --glob '!package-lock.json' --glob '!.gitignore' --glob '!.oxlintrc.json' --hidden -g '!.git' .
