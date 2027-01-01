import { defineConfig, mergeConfig } from 'vite';
import sharedConfig from './vite.config.ts';
import pkg from './package.json' with { type: 'json' };

const manifest: {
	dependencies?: Record<string, string>;
	peerDependencies?: Record<string, string>;
} = pkg;
const externalDependencies = Object.keys({
	...manifest.dependencies,
	...manifest.peerDependencies,
});

export default mergeConfig(
	sharedConfig,
	defineConfig({
		build: {
			target: 'es2020',
			emptyOutDir: false,
			sourcemap: true,
			lib: {
				entry: 'src/index.ts',
				formats: ['es'],
				fileName: 'index',
				cssFileName: 'index',
			},
			rolldownOptions: {
				external: (id) =>
					externalDependencies.some((dep) => id === dep || id.startsWith(dep + '/')),
			},
		},
	}),
);
