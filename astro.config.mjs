// @ts-check
import 'dotenv/config';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: process.env.LEADCMS_URL || 'http://localhost:45437', //replace this with our live site URL
  integrations: [
    mdx(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  output: 'static', //keep this: contents needs to be staticly generated
  build: {
    format: 'file',
  },
});
