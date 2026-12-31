import { defineConfig } from 'astro/config';

// Saat memakai domain sendiri: ganti `site`, lalu hapus `base`.
export default defineConfig({
  site: 'https://mohramadan24.github.io',
  base: '/bosstrans-website',
  trailingSlash: 'always',
});
