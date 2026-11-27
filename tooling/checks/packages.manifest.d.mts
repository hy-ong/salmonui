// Types for the TypeScript readers of packages.manifest.mjs (the docs site
// reads the release version). The package entries stay loosely typed.

/** The release version of every published package. */
export declare const VERSION: string;
export declare const PACKAGES: readonly Record<string, unknown>[];
export declare const PACKAGE_NAMES: readonly string[];
export declare function manifestOf(name: string): Record<string, unknown> | undefined;
export declare function familySubpath(pkg: Record<string, unknown>, fam: Record<string, unknown>): string;
export declare function allFamilies(): Record<string, unknown>[];
