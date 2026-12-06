// @ts-check
import { defineConfig } from 'astro/config';

// Production defaults. A preview host (GitHub Pages) overrides both at build time:
//   SITE_URL=https://eric-vnext.github.io BASE_PATH=/dcc-website npm run build
const site = process.env.SITE_URL || 'https://www.delawarechorus.com';
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

// Legacy WordPress routes keep resolving. Until their own pages exist,
// each one points at the matching section of the homepage.
export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  redirects: {
    '/performances': `${base}#concert`,
    '/about-us': `${base}#community`,
    '/donate': `${base}#give`,
    '/contact-us': `${base}#contact`,
    '/attribution': base,
  },
});
