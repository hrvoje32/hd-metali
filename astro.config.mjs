import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  integrations: [react(), {
    name: 'local-design-preview',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') injectRoute({ pattern: '/design-system', entrypoint: fileURLToPath(new URL('./src/preview/design-system.astro', import.meta.url)) });
      },
    },
  }],
  output: 'static',
  vite: {
    build: {
      target: 'es2022',
    },
  },
});
