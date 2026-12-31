import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = '/bosstrans-website/';

// Alamat di hasil build dibuat relatif, supaya folder `dist` yang sama jalan
// di github.io/bosstrans-website/ maupun langsung di domain sendiri.
const alamatRelatif = {
  name: 'alamat-relatif',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const akar = fileURLToPath(dir);
      for (const nama of await readdir(akar, { recursive: true })) {
        if (!/\.(html|css)$/.test(nama)) continue;
        const berkas = join(akar, nama);
        let isi = await readFile(berkas, 'utf8');
        const naik = '../'.repeat(relative(akar, berkas).split(sep).length - 1) || './';
        isi = isi.replaceAll(`="${base}`, `="${naik}`).replaceAll(`url(${base}`, `url(${naik}`);
        // Halaman 404 bisa muncul di alamat mana pun, jadi akarnya ditentukan saat dibuka.
        if (nama === '404.html') isi = isi.replace('<head>', `<head><script>document.write('<base href="' + (location.pathname.startsWith('${base}') ? '${base}' : '/') + '">')</script>`);
        await writeFile(berkas, isi);
      }
    },
  },
};

export default defineConfig({
  site: 'https://boss-trans.trinitymerge.my.id',
  base,
  trailingSlash: 'always',
  integrations: [alamatRelatif],
});
