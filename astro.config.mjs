// @ts-check
import 'dotenv/config';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import { fileURLToPath } from "url";

export default defineConfig({
  site: process.env.SITE_URL || 'https://leadcms.ai',
  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@/components": fileURLToPath(new URL("./src/components", import.meta.url)),
        "@/libs": fileURLToPath(new URL("./src/libs", import.meta.url)),
        "@/hooks": fileURLToPath(new URL("./src/hooks", import.meta.url)),
        "@/types": fileURLToPath(new URL("./src/types", import.meta.url))
      },
    },
  },
  integrations: [
    mdx(),
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  output: 'static', //keep this: contents needs to be statically generated
  build: {
    format: 'file',
  },
});
