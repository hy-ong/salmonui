// Cached lookups for lookup (foreign-key) columns. A lookup satisfies the Data Grid engine's
// structural `LookupSource` (`load({ keys, keyField, displayField, signal })`)
// and keeps a per-key cache: resolved and known-missing keys are served from
// the cache, only uncached keys reach the loader, identical in-flight keys
// are joined, and entries expire after `ttl` by the injected scheduler.

import { abortError, createAbortController, systemScheduler, type AbortControllerLike } from './scheduler.js';
import { postJson, ProtocolError, type FetchTransportOptions } from './transport.js';
import type { AbortSignalLike, Json, Scheduler } from './types.js';

export interface LookupRequest {
  readonly keys: readonly Json[];
  readonly keyField: string;
  readonly displayField: string;
  readonly signal: AbortSignalLike;
}

export interface LookupOptions {
  /** Loads the rows of `keys` (only keys not cached). May return extra rows; they are cached too. */
  load(request: LookupRequest): readonly unknown[] | Promise<readonly unknown[]>;
  /** Field of the returned rows holding the looked-up value. Default: the request's `keyField`. Dot paths allowed. */
  readonly keyField?: string;
  /** Entry lifetime in ms. Default: never expires. */
  readonly ttl?: number;
  readonly scheduler?: Scheduler;
}

export interface CachedLookup {
  load(request: LookupRequest): Promise<readonly unknown[]>;
  /** Cached row of a key: the row, null when known missing, undefined when not cached. */
  peek(key: Json): unknown;
  /** Drops every entry (or one key). */
  invalidate(key?: Json): void;
  /** Loader calls so far (instrumentation). */
  readonly loads: number;
}

interface Entry {
  readonly row: unknown;
  readonly at: number;
}

/** One loader call, shared by every `load` waiting for one of its keys. */
interface Batch {
  /** Row per requested key (null when the loader did not return it). */
  readonly rows: Promise<ReadonlyMap<string, unknown>>;
  readonly controller: AbortControllerLike;
  consumers: number;
}

function readPath(row: unknown, path: string): unknown {
  let current = row;
  for (const part of path.split('.')) {
    if (current == null) return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}

const cacheKey = (key: unknown): string => (key instanceof Date ? String(key.getTime()) : String(key));

/** Wraps a loader as a cached Data Grid engine `LookupSource`. One lookup may back several columns and grids. */
export function createLookup(options: LookupOptions): CachedLookup {
  const scheduler = options.scheduler ?? systemScheduler();
  const ttl = options.ttl ?? Infinity;
  const cache = new Map<string, Entry>();
  const inFlight = new Map<string, Batch>();
  let loads = 0;
  let generation = 0;

  const fresh = (entry: Entry | undefined): entry is Entry => entry !== undefined && (ttl === Infinity || scheduler.now() - entry.at < ttl);

  async function fetchKeys(keys: Json[], request: LookupRequest): Promise<ReadonlyMap<string, unknown>> {
    loads++;
    const gen = generation;
    const rows = await options.load({ ...request, keys });
    const keyField = options.keyField ?? request.keyField;
    const at = scheduler.now();
    const found = new Map<string, unknown>();
    for (const row of Array.isArray(rows) ? rows : []) {
      const key = readPath(row, keyField);
      if (key != null) found.set(cacheKey(key), row);
    }
    for (const key of keys) if (!found.has(cacheKey(key))) found.set(cacheKey(key), null);
    // Rows requested before an `invalidate()` answer their callers but are not kept.
    if (gen === generation) for (const [k, row] of found) cache.set(k, { row, at });
    return found;
  }

  const release = (batch: Batch): void => {
    for (const [k, b] of inFlight) if (b === batch) inFlight.delete(k);
  };

  /** Waits for a batch; the loader is aborted only when every waiting caller has aborted. */
  const join = (batch: Batch, signal: AbortSignalLike): Promise<ReadonlyMap<string, unknown>> => {
    batch.consumers++;
    return new Promise((resolve, reject) => {
      const onAbort = (): void => {
        signal.removeEventListener('abort', onAbort);
        reject(abortError(signal));
        if (--batch.consumers === 0) {
          release(batch);
          batch.controller.abort();
        }
      };
      if (signal.aborted) {
        onAbort();
        return;
      }
      signal.addEventListener('abort', onAbort);
      batch.rows.then(
        (rows) => {
          signal.removeEventListener('abort', onAbort);
          resolve(rows);
        },
        (error: unknown) => {
          signal.removeEventListener('abort', onAbort);
          reject(error);
        },
      );
    });
  };

  return {
    async load(request) {
      const rows = new Map<string, unknown>();
      const missing: Json[] = [];
      const waits = new Set<Batch>();
      for (const key of request.keys) {
        const k = cacheKey(key);
        const entry = cache.get(k);
        if (fresh(entry)) {
          rows.set(k, entry.row);
          continue;
        }
        const pending = inFlight.get(k);
        if (pending) waits.add(pending);
        else missing.push(key);
      }
      if (missing.length) {
        const controller = createAbortController();
        const batch: Batch = { rows: fetchKeys(missing, { ...request, signal: controller.signal }), controller, consumers: 0 };
        for (const key of missing) inFlight.set(cacheKey(key), batch);
        const settled = (): void => release(batch);
        batch.rows.then(settled, settled);
        waits.add(batch);
      }
      for (const found of await Promise.all([...waits].map((batch) => join(batch, request.signal)))) {
        for (const [k, row] of found) if (!rows.has(k)) rows.set(k, row);
      }
      const out: unknown[] = [];
      for (const key of request.keys) {
        const row = rows.get(cacheKey(key));
        if (row != null) out.push(row);
      }
      return out;
    },
    peek(key) {
      const entry = cache.get(cacheKey(key));
      return fresh(entry) ? entry.row : undefined;
    },
    invalidate(key) {
      generation++;
      inFlight.clear();
      if (key === undefined) cache.clear();
      else cache.delete(cacheKey(key));
    },
    get loads() {
      return loads;
    },
  };
}

export interface JsonLookupOptions extends FetchTransportOptions {
  /** Lookup name the server knows (`createJsonQueryHandler(rows, { lookups: { [name]: rows } })`). */
  readonly name: string;
  readonly ttl?: number;
  readonly scheduler?: Scheduler;
}

/**
 * Cached lookup over the JSON protocol endpoint:
 * `{ v: 1, lookup: { name, keys, keyField, displayField } }` -> `{ v: 1, rows }`.
 */
export function createJsonLookup(options: JsonLookupOptions): CachedLookup {
  return createLookup({
    ...(options.ttl !== undefined ? { ttl: options.ttl } : {}),
    ...(options.scheduler ? { scheduler: options.scheduler } : {}),
    async load({ keys, keyField, displayField, signal }) {
      const res = (await postJson(options, { v: 1, lookup: { name: options.name, keys, keyField, displayField } }, signal)) as {
        rows?: unknown[];
        error?: { code: string; message: string };
      };
      if (res.error) throw new ProtocolError(res.error.code, res.error.message);
      return Array.isArray(res.rows) ? res.rows : [];
    },
  });
}
