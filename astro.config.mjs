import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://erzatiam.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
