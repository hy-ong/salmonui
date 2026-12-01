// Reads the locale sources (packages/locales/src/sources/<dir>/) without
// running them: which directories there are, their meta.json and the
// families each file exports. Shared by the generator, the checks and the
// migration script.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { kindOf, sourceDir, sourceTag } from './resolve.mjs';

export const localesRoot = new URL('../../packages/locales/', import.meta.url).pathname;
export const sourcesRoot = join(localesRoot, 'src/sources');

export const STATUSES = ['draft', 'needs-review', 'reviewed'];

/** `{ buttons: ['button', ...], ... }`: the families (value exports) of each file of a source directory. */
export function familiesOf(dir) {
  return Object.fromEntries(
    readdirSync(dir)
      .filter((name) => name.endsWith('.ts'))
      .sort()
      .map((name) => [name.slice(0, -3), [...readFileSync(join(dir, name), 'utf8').matchAll(/^export const (\w+)/gm)].map((m) => m[1])]),
  );
}

/** Files and families a source lacks or has in excess of the English source (a delta may leave them out). */
export function fileProblems(source, english) {
  const problems = [];
  for (const [file, families] of Object.entries(source.families)) {
    for (const family of families) if (!english.families[file]?.includes(family)) problems.push(`${file}.ts: ${family} is not a family of en/${file}.ts`);
  }
  if (source.kind !== 'full') return problems;
  for (const [file, families] of Object.entries(english.families)) {
    if (!source.families[file]) problems.push(`${file}.ts: the file is missing (${families.join(', ')})`);
    else for (const family of families) if (!source.families[file].includes(family)) problems.push(`${file}.ts: ${family} is missing`);
  }
  return problems;
}

/** Every source, `{ dir, tag, kind, meta, families, problems }`; `problems` are about the directory and its meta.json. */
export function readSources(root = sourcesRoot) {
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => {
      const path = join(root, name);
      const tag = sourceTag(name);
      const problems = [];
      const kind = kindOf(tag);
      if (sourceDir(tag) !== name) problems.push(`the source of ${tag} belongs in ${sourceDir(tag)}/`);
      else if (kind === 'inherit') problems.push(`${tag} inherits its text and takes no source (see DELTA_TAGS in tooling/locales/resolve.mjs)`);
      let meta = {};
      if (!existsSync(join(path, 'meta.json'))) problems.push('meta.json is missing');
      else {
        try {
          meta = JSON.parse(readFileSync(join(path, 'meta.json'), 'utf8'));
        } catch (error) {
          problems.push(`meta.json: ${error.message}`);
        }
        if (meta.tag !== tag) problems.push(`meta.json: "tag" must be "${tag}"`);
        if (!STATUSES.includes(meta.status)) problems.push(`meta.json: "status" must be one of ${STATUSES.join(', ')}`);
        if (!Array.isArray(meta.review)) problems.push('meta.json: "review" must list the keys to review ("family.key")');
      }
      return { dir: name, path, tag, kind, meta, families: familiesOf(path), problems };
    });
}
