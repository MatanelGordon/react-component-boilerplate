# Gates: modern toolchain

- [x] Vite library build emits JavaScript, styles, and declarations
      CHECK: npm run build && test -s dist/index.js && test -s dist/index.d.ts && test -s dist/index.css
- [x] Vitest passes the component test suite
      CHECK: npm test
- [x] TypeScript and lint rules pass
      CHECK: npm run check && npm run lint
- [x] Formatter accepts the files
      CHECK: npm run format:check
- [x] Histoire builds the migrated React stories
      CHECK: npm run story:build && test -s .histoire/dist/index.html
- [x] Removed tooling has no active references
      CHECK: ! rg -i 'storybook|webpack|prettier|eslint' --glob '!GATES.md' --glob '!package-lock.json' --glob '!.gitignore' --glob '!.oxlintrc.json' --hidden -g '!.git' .
