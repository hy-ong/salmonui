// Build-time `lastmod` dates: the commit date of the last git commit
// touching a page's source files, so every build of one commit gives the
// same dates. A source with uncommitted changes still dates from its last
// commit (the working tree is published only once it is committed); a
// source no commit touches yet (untracked, or missing) takes the HEAD
// commit date. Outside a git checkout the newest file modification time
// stands in. Never the build clock, which would give every page one date.
// Dates are UTC to the second (`2026-11-26T08:15:00Z`, a W3C datetime).
// Server-only.
import { execFileSync } from 'node:child_process';
import { readdirSync, realpathSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/** Raw stdout, or undefined on failure. */
function git(args: readonly string[], cwd: string): string | undefined {
  try {
    return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 * 1024 * 1024 });
  } catch {
    return undefined;
  }
}

/**
 * One read of the repository: the newest commit date of every path the
 * history touches, and the HEAD commit date. Two git processes for the
 * whole sitemap instead of one per source (the sitemap dates thousands of
 * reference routes, and per-route `git log` took the `/sitemap.xml` export
 * past Next's 60 s page limit).
 */
type GitSnapshot = { root: string; head: string; dates: Map<string, string>; memo: Map<string, string> };

function readSnapshot(cwd: string): GitSnapshot | undefined {
  const top = git(['rev-parse', '--show-toplevel'], cwd)?.trim();
  if (!top) return undefined;
  const head = git(['log', '-1', '--format=%cI', 'HEAD'], top)?.trim();
  const log = git(['log', '--format=%x01%cI', '--name-only', '--diff-merges=combined', '-z'], top);
  if (!head || log === undefined) return undefined;
  const dates = new Map<string, string>();
  for (const chunk of log.split('\x01')) {
    const [date, ...names] = chunk.split('\0');
    if (!date) continue;
    for (const raw of names) {
      const name = raw.replace(/^\n/, '');
      if (name === '') continue;
      const known = dates.get(name);
      if (known === undefined || Date.parse(date) > Date.parse(known)) dates.set(name, date);
    }
  }
  return { root: realpathSync(top), head, dates, memo: new Map() };
}

/**
 * The snapshot, read once per production build or `next start` process; in
 * `next dev` it is re-read after a second, so one sitemap request shares
 * one read and later commits still show.
 */
let snapshot: { cwd: string; at: number; value: GitSnapshot | undefined } | undefined;

function currentSnapshot(cwd: string): GitSnapshot | undefined {
  const now = Date.now();
  const fresh = snapshot && snapshot.cwd === cwd && (process.env.NODE_ENV === 'production' || now - snapshot.at < 1000);
  if (!fresh) snapshot = { cwd, at: now, value: readSnapshot(cwd) };
  return snapshot!.value;
}

/** Repository-relative `/` path of `path`, or undefined when it does not exist or lies outside the repository. */
function repoPath(root: string, path: string): string | undefined {
  let real: string;
  try {
    real = realpathSync(path);
  } catch {
    return undefined;
  }
  const rel = relative(root, real);
  if (rel.startsWith('..')) return undefined;
  return rel.split(sep).join('/');
}

/** Newest commit date of a file or directory; HEAD's date when no commit touches it yet. */
function dateOf(git: GitSnapshot, rel: string): string {
  let latest = git.dates.get(rel);
  if (latest === undefined) {
    // A directory: the newest file under it.
    const prefix = rel === '' ? '' : `${rel}/`;
    for (const [name, date] of git.dates) if (name.startsWith(prefix) && (latest === undefined || Date.parse(date) > Date.parse(latest))) latest = date;
  }
  return latest ?? git.head;
}

/** Newest modification time under `path` (a file or directory), or undefined when it does not exist. */
function mtimeOf(path: string): number | undefined {
  let stat;
  try {
    stat = statSync(path);
  } catch {
    return undefined;
  }
  if (!stat.isDirectory()) return stat.mtimeMs;
  let latest: number | undefined;
  for (const name of readdirSync(path)) {
    const time = mtimeOf(join(path, name));
    if (time !== undefined && (latest === undefined || time > latest)) latest = time;
  }
  return latest;
}

const mtimes = new Map<string, number | undefined>();

/** Date of one file or directory: its last commit, else HEAD's; without git, its newest modification time. */
function sourceDate(path: string, cwd: string): string | undefined {
  const git = currentSnapshot(cwd);
  if (!git) {
    if (!mtimes.has(path)) mtimes.set(path, mtimeOf(path));
    const time = mtimes.get(path);
    return time === undefined ? undefined : new Date(time).toISOString();
  }
  const known = git.memo.get(path);
  if (known !== undefined) return known;
  const rel = repoPath(git.root, path);
  const date = rel === undefined ? git.head : dateOf(git, rel);
  git.memo.set(path, date);
  return date;
}

/** `2026-11-26T08:15:00Z`: UTC, whole seconds. */
export function w3cDate(date: string | number | Date): string {
  return new Date(date).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/**
 * The latest modification date of `paths` (absolute files or directories)
 * as a `w3cDate`. Each path dates from the last commit touching it (see the
 * top of this file). With no date at all (no git and no such file) the
 * result is the Unix epoch, which site:check's distinct-date rule reports.
 */
export function lastModified(paths: readonly string[], cwd: string = process.cwd()): string {
  let latest: string | undefined;
  for (const path of paths) {
    const date = sourceDate(path, cwd);
    if (date !== undefined && (latest === undefined || Date.parse(date) > Date.parse(latest))) latest = date;
  }
  return w3cDate(latest ?? 0);
}
