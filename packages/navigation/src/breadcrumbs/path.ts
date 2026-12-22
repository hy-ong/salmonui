// Route paths of the `items` form: pure string work, identical on the server and the client.

export type BreadcrumbParams = Readonly<Record<string, string | number>>;

export interface BreadcrumbPath {
  /** The accumulated path, starting with `/`; `undefined` for an item without `path`. */
  readonly href: string | undefined;
  /** The segments up to and including this item, params replaced. */
  readonly paths: readonly string[];
}

/** Replaces each `:key` that `params` has; unknown keys stay as written. */
export function fillParams(text: string, params: BreadcrumbParams, encode = false): string {
  return text.replace(/:([A-Za-z_]\w*)/g, (match, key: string) => {
    if (!Object.hasOwn(params, key)) return match;
    const value = String(params[key]);
    return encode ? encodeURIComponent(value) : value;
  });
}

/** Each item's path continues the previous ones; empty segments (doubled slashes) are dropped. */
export function resolvePaths(paths: readonly (string | undefined)[], params: BreadcrumbParams): BreadcrumbPath[] {
  const trail: string[] = [];
  return paths.map((path) => {
    if (path) for (const segment of path.split('/')) if (segment) trail.push(fillParams(segment, params, true));
    return { href: path ? `/${trail.join('/')}` : undefined, paths: trail.slice() };
  });
}
