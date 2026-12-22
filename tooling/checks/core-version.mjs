// Writes the version of packages/core/package.json into `CORE_VERSION`
// (packages/core/src/internal/dev.ts, the duplicate-core warning). Runs in
// `version-packages`; `--check` fails when the two differ.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const target = new URL('packages/core/src/internal/dev.ts', root);
const { version } = JSON.parse(readFileSync(new URL('packages/core/package.json', root), 'utf8'));
const CONSTANT = /(export const CORE_VERSION = ')([^']*)(';)/;

const source = readFileSync(target, 'utf8');
const current = CONSTANT.exec(source)?.[2];
if (current === undefined) {
  console.error('packages/core/src/internal/dev.ts declares no CORE_VERSION.');
  process.exit(1);
}
if (current !== version) {
  if (process.argv.includes('--check')) {
    console.error(`CORE_VERSION is ${current}, packages/core is ${version}; run \`node tooling/checks/core-version.mjs\`.`);
    process.exit(1);
  }
  writeFileSync(target, source.replace(CONSTANT, `$1${version}$3`));
  console.log(`CORE_VERSION ${current} -> ${version}`);
}
