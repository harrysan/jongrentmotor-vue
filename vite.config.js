import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: ['index.html', 'contact.html', 'motor.html', 'ketersediaan.html', 'admin.html']
        .map((page) => fileURLToPath(new URL(page, import.meta.url))),
    },
  },
});
