import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		babel({ presets: [reactCompilerPreset()] }),
		tailwindcss(),
	],
	build: {
		rollupOptions: {
			input: {
				index: 'index.html',
				background: 'src/background/index.ts',
				offscreen: 'src/offscreen/audio.html'
			},
			output: {
				entryFileNames: '[name].js'
			}
		}
	}
});
