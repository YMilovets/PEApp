import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
	base: '/PEApp',
	plugins: [react()],
	build: {
		outDir: 'build',
		target: 'es2022',
	},
	resolve: {
		// Shorten the path for import reading
		alias: {
			'@': resolve(__dirname, './src'),
		},
	},
});
