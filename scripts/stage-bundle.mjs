// Run only against an isolated copy. The ordinary build has no signing path.
import fs from 'node:fs';
import { initializeNew } from './material.mjs';
import { validatePacks } from './validate-packs.mjs';
import { validateSite } from './validate-site.mjs';

const rootDir = process.argv[2];
initializeNew(rootDir, JSON.parse(fs.readFileSync(0, 'utf8')));
const pack = validatePacks({ rootDir, writeCatalog: true });
const result = pack.ok ? validateSite(rootDir) : pack;
if (!result.ok) {
  console.error(result.errors.join('\n'));
  process.exit(2);
}
