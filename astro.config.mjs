import { defineConfig } from 'astro/config';

// Fully static site. `astro build` writes dist/.
export default defineConfig({
  site: 'https://phucduocdoan.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
