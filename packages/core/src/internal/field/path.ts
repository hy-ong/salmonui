// Field names as paths (`user.address.city`, `lines.0.qty`), as the Data
// Grid's `field: 'a.b'`. Values are copied along the path, never mutated. A
// numeric segment below a missing value makes an array.

type Tree = Record<string, unknown>;

const INDEX = /^\d+$/;
const isTree = (value: unknown): value is Tree => value !== null && typeof value === 'object';

/** Called for every array that replaces another one at the same path. */
export type ArrayCopied = (from: readonly unknown[], to: readonly unknown[]) => void;

export function getPath(tree: unknown, name: string): unknown {
  let at = tree;
  for (const key of name.split('.')) {
    if (!isTree(at)) return undefined;
    at = at[key];
  }
  return at;
}

export function hasPath(tree: unknown, name: string): boolean {
  let at = tree;
  for (const key of name.split('.')) {
    if (!isTree(at) || !Object.hasOwn(at, key)) return false;
    at = at[key];
  }
  return true;
}

export function setPath<T>(tree: T, name: string, value: unknown, copied?: ArrayCopied): T {
  const keys = name.split('.');
  const write = (base: unknown, depth: number): unknown => {
    if (depth === keys.length) {
      if (Array.isArray(base) && Array.isArray(value)) copied?.(base, value);
      return value;
    }
    const key = keys[depth]!;
    const copy = (Array.isArray(base) ? base.slice() : isTree(base) ? { ...base } : INDEX.test(key) ? [] : {}) as Tree;
    if (Array.isArray(base)) copied?.(base, copy as unknown as unknown[]);
    const next = write(Object.hasOwn(copy, key) ? copy[key] : undefined, depth + 1);
    // An own property whatever the name (`__proto__` included).
    Object.defineProperty(copy, key, { value: next, writable: true, enumerable: true, configurable: true });
    return copy;
  };
  return write(tree, 0) as T;
}

/** Without the value at `name`; an array entry stays (`FormList` removes those). */
export function deletePath<T>(tree: T, name: string, copied?: ArrayCopied): T {
  const at = name.lastIndexOf('.');
  const parent = at < 0 ? tree : getPath(tree, name.slice(0, at));
  const key = name.slice(at + 1);
  if (!isTree(parent) || Array.isArray(parent) || !Object.hasOwn(parent, key)) return tree;
  const { [key]: _gone, ...rest } = parent;
  return at < 0 ? (rest as T) : setPath(tree, name.slice(0, at), rest, copied);
}

const isPlain = (value: unknown): value is Tree => {
  if (!isTree(value)) return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
};

/** `patch` over `tree`: plain objects merge key by key, everything else is replaced; `leaf` gets the path of each replaced value. */
export function mergePaths<T>(tree: T, patch: object, copied?: ArrayCopied, leaf?: (name: string) => void, prefix = ''): T {
  let out = tree;
  for (const [key, value] of Object.entries(patch)) {
    const name = prefix + key;
    if (isPlain(value) && Object.keys(value).length) out = mergePaths(out, value, copied, leaf, `${name}.`);
    else {
      out = setPath(out, name, value, copied);
      leaf?.(name);
    }
  }
  return out;
}

/** Whether `name` is `other` or a path inside it. */
export const isWithin = (name: string, other: string): boolean => name === other || name.startsWith(`${other}.`);
