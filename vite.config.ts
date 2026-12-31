import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

import { cloudflare } from "@cloudflare/vite-plugin";
import { seoPages } from './scripts/vite-seo';

export default defineConfig({
  plugins: [react(), cloudflare(), seoPages()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
});