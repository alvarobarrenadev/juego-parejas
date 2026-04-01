import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: "/juego-parejas/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
      },
    },
  },
  css: {
    devSourcemap: true, // Facilita la depuración de Sass
  },
});