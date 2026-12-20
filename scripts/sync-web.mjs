import { cp, mkdir, rm } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const web = new URL('../www/', import.meta.url);
await rm(web, { recursive: true, force: true });
await mkdir(web, { recursive: true });
for (const item of ['index.html', 'manifest.webmanifest', 'sw.js', 'icons']) {
  await cp(new URL(item, root), new URL(item, web), { recursive: true });
}
console.log('Web assets copied to www/');
