import react from '@vitejs/plugin-react';
import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
	// The classic JSX runtime keeps the published ES module compatible with React 16/17.
	plugins: [react({ jsxRuntime: 'classic' })],
	test: {
		environment: 'jsdom',
		include: ['**/*.{test,spec}.{ts,tsx}'],
		exclude: [...configDefaults.exclude, '**/dist/**', '**/.histoire/**'],
	},
});
