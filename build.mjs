import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
const root = new URL('.', import.meta.url);
const dist = new URL('dist/', root);
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
for (const file of ['index.html','commercial.html','residential.html','vacation-rentals.html','property-management.html','premium.css','presentation.css','brand-mark.svg','.nojekyll','assets']) {
  cpSync(new URL(file, root), new URL(file, dist), { recursive: true });
}
console.log('Static site built in '+resolve('dist'));
