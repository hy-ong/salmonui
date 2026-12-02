// Reads the locale sources (packages/locales/src/sources/<dir>/) without
// running them: which directories there are and the families each file
// exports. Shared by the generator and the checks.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { kindOf, sourceDir, sourceTag } from './resolve.mjs';

export const localesRoot = new URL('../../packages/locales/', import.meta.url).pathname;
export const sourcesRoot = join(localesRoot, 'src/sources');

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

/** Every source, `{ dir, tag, kind, families, problems }`; `problems` are about the directory. */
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
      else if (kind === 'none') problems.push(`${tag} has no translation (only languages CLDR rates as modern, see tooling/locales/resolve.mjs)`);
      return { dir: name, path, tag, kind, families: familiesOf(path), problems };
    });
}
