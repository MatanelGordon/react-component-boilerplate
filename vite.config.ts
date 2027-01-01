import react from '@vitejs/plugin-react';
import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [react()],
	test: {
		environment: 'jsdom',
		include: ['**/*.{test,spec}.{ts,tsx}'],
		exclude: [...configDefaults.exclude, '**/dist/**', '**/.histoire/**'],
	},
});
