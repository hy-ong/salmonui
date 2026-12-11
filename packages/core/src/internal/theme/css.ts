import type { SalmonThemeInput, ThemeTokens } from './derive.js';
import { SURFACES, resolveScope, type ScopeTheme } from './scope.js';
import { contrastSurface, deriveSurface, surfaceRoles, surfaceVariables, type DerivedSurface } from './surfaces.js';

function block(selectors: readonly string[], tokens: ThemeTokens, extra = '', indent = ''): string {
  const body = Object.entries(tokens)
    .map(([name, value]) => `${indent}  ${name}: ${value};`)
    .join('\n');
  return `${indent}${selectors.join(',\n' + indent)} {\n${extra ? `${indent}  ${extra}\n` : ''}${body}\n${indent}}`;
}

/**
 * The density metric sets: variable, `default` px,
 * `compact` px. Component CSS reads these with the `default` values as
 * fallbacks, so only a scope that sets `density` emits them.
 */
const DENSITY: readonly (readonly [string, number, number])[] = [
  ['control-height-sm', 24, 20],
  ['control-height-md', 32, 28],
  ['control-height-lg', 40, 36],
  ['control-padding-sm', 8, 6],
  ['control-padding-md', 12, 10],
  ['control-padding-lg', 16, 14],
  ['font-size-cell', 14, 13],
];

/** `data-salmon-surface` value (and variable infix) per surface. */
const ATTR = { sidebar: 'sidebar', appBar: 'app-bar', tableHeader: 'table-header' } as const;

export interface ThemeCssOptions {
  /** Also apply the theme to `:root` and paint the body with it (used by the precompiled default stylesheet). */
  readonly root?: boolean;
  /** Tokens to put first in the light block: the fixed tokens of the precompiled default stylesheet (`fixed.ts`). */
  readonly fixed?: ThemeTokens;
}

/**
 * Deterministic CSS text that sets every `--salmon-*` variable for a theme
 * scope in both schemes, including `prefers-contrast: more` overrides, the
 * density set and the surfaces the scope sets.
 */
export function createThemeCss(input?: SalmonThemeInput | ScopeTheme, options: ThemeCssOptions = {}): string {
  const theme = input && 'hash' in input ? input : resolveScope(input);
  const scope = `[data-salmon-theme="${theme.hash}"]`;
  const bases = options.root ? [':root', scope] : [scope];
  // Explicit dark: on the scope itself, or inherited from a host ancestor when the scope sets no scheme.
  const dark = [
    ...(options.root ? [':root[data-salmon-color-scheme="dark"]'] : []),
    `${scope}[data-salmon-color-scheme="dark"]`,
    `[data-salmon-color-scheme="dark"] ${scope}:not([data-salmon-color-scheme])`,
  ];
  const autoDark = [
    ...(options.root ? [':root:not([data-salmon-color-scheme="light"])'] : []),
    `${scope}:not([data-salmon-color-scheme="light"]):not([data-salmon-color-scheme="light"] *)`,
  ];
  // The fixed tokens come from `:root` (core/styles.css); a scope sets only the font it changes. Font, density
  // and surfaces are scheme-independent: they join the light block (the dark blocks do not reset them) and the
  // surface subtree rules follow the scheme blocks.
  const light: Record<string, string> = { ...options.fixed };
  if (theme.font) light['--salmon-font-sans'] = theme.font;
  if (theme.density) for (const [name, normal, compact] of DENSITY) light[`--salmon-${name}`] = `${theme.density === 'compact' ? compact : normal}px`;
  const rules: string[] = [];
  const contrastRules: string[] = [];
  const contrastVariables: Record<string, string> = {};
  // A surface set to the primary color takes, in the dark scheme, the dark scheme's primary (its
  // `--salmon-color-primary`) instead of the seed: variables in the dark blocks, and subtree rules for the dark
  // contexts of those blocks.
  const darkVariables: Record<string, string> = {};
  const darkContrastVariables: Record<string, string> = {};
  const darkRules: string[] = [];
  const darkContrastRules: string[] = [];
  const autoRules: string[] = [];
  const autoContrastRules: string[] = [];
  const lightAttr = '[data-salmon-color-scheme="light"]';
  const darkScopes = [`${scope}[data-salmon-color-scheme="dark"]`, `[data-salmon-color-scheme="dark"] ${scope}:not([data-salmon-color-scheme])`];
  const autoScopes = [`${scope}:not(${lightAttr}):not(${lightAttr} *)`];
  const paint = (d: DerivedSurface): string => `color-scheme: ${d.dark ? 'dark' : 'light'};\n  background-color: ${d.bg};\n  color: ${d.fg};`;
  const indented = (d: DerivedSurface): string => paint(d).replaceAll('\n', '\n  ');
  for (const name of SURFACES) {
    const seed = theme.surfaces[name];
    if (!seed) continue;
    const s = deriveSurface(seed, theme);
    const attr = `[data-salmon-surface="${ATTR[name]}"]`;
    Object.assign(light, surfaceVariables(ATTR[name], s));
    // Every scope sets the table header (the primary color by default), so its rule stops at a nested scope with
    // another hash, which paints its own; the precompiled stylesheet also paints it outside any scope, below them.
    const table = name === 'tableHeader';
    const nested = `${scope} [data-salmon-theme]:not(${scope}) ${attr}`;
    const outside = `[data-salmon-theme] ${attr}, [data-salmon-theme]${attr}`;
    const selectors = table
      ? [`${scope}${attr}`, `${scope} ${attr}:not(${nested})`, ...(options.root ? [`:where(:root) ${attr}:not(${outside})`] : [])]
      : [`${scope}${attr}`, `${scope} ${attr}`];
    rules.push(block(selectors, surfaceRoles(s), paint(s)));
    // prefers-contrast: more keeps 7:1 body text on the surface too: the seed moves away from its foreground.
    const c = contrastSurface(s, theme);
    if (c !== s) {
      Object.assign(contrastVariables, surfaceVariables(ATTR[name], c));
      contrastRules.push(block(selectors, surfaceRoles(c), indented(c), '  '));
    }
    if (!theme.primarySurfaces.includes(name)) continue;
    const ds = deriveSurface(theme.dark['--salmon-color-primary'] as string, theme);
    const dc = contrastSurface(ds, theme);
    // The surface in a dark scope (or root), except inside a light-scheme element within it. These selectors have
    // the specificity of the ones above or more, and their rules come after them.
    const inDark = (scopes: readonly string[], root: string): string[] => [
      ...scopes.flatMap((d) => [`${d}${attr}`, `${d} ${attr}:not(${d} ${lightAttr} ${attr}${table ? `, ${nested}` : ''})`]),
      ...(table && options.root ? [`:where(${root}) ${attr}:not(${outside}, ${lightAttr} ${attr})`] : []),
    ];
    const darkSelectors = inDark(darkScopes, ':root[data-salmon-color-scheme="dark"]');
    const autoSelectors = inDark(autoScopes, `:root:not(${lightAttr})`);
    Object.assign(darkVariables, surfaceVariables(ATTR[name], ds));
    darkRules.push(block(darkSelectors, surfaceRoles(ds), paint(ds)));
    autoRules.push(block(autoSelectors, surfaceRoles(ds), indented(ds), '  '));
    if (dc !== ds) {
      Object.assign(darkContrastVariables, surfaceVariables(ATTR[name], dc));
      darkContrastRules.push(block(darkSelectors, surfaceRoles(dc), indented(dc), '  '));
      autoContrastRules.push(block(autoSelectors, surfaceRoles(dc), indented(dc), '  '));
    }
  }
  const darkTokens = { ...darkVariables, ...theme.dark };
  const darkContrastTokens = { ...darkContrastVariables, ...theme.darkContrast };
  const parts = [
    block(bases, { ...light, ...theme.light }, 'color-scheme: light;'),
    block(dark, darkTokens, 'color-scheme: dark;'),
    `@media (prefers-color-scheme: dark) {\n${block(autoDark, darkTokens, 'color-scheme: dark;', '  ')}\n}`,
    `@media (prefers-contrast: more) {\n${block(bases, { ...contrastVariables, ...theme.lightContrast }, '', '  ')}\n${block(dark, darkContrastTokens, '', '  ')}\n}`,
    `@media (prefers-contrast: more) and (prefers-color-scheme: dark) {\n${block(autoDark, darkContrastTokens, '', '  ')}\n}`,
    ...rules,
    ...(contrastRules.length ? [`@media (prefers-contrast: more) {\n${contrastRules.join('\n')}\n}`] : []),
    ...darkRules,
    ...(autoRules.length ? [`@media (prefers-color-scheme: dark) {\n${autoRules.join('\n')}\n}`] : []),
    ...(darkContrastRules.length ? [`@media (prefers-contrast: more) {\n${darkContrastRules.join('\n')}\n}`] : []),
    ...(autoContrastRules.length ? [`@media (prefers-contrast: more) and (prefers-color-scheme: dark) {\n${autoContrastRules.join('\n')}\n}`] : []),
  ];
  // The page: the body's background and text, read from the document root, whose variables are the outermost
  // ThemeProvider's theme (it puts its hash and scheme on `<html>`). The body's background also paints the canvas;
  // printed pages keep the paper (print containers such as the Data Grid's print black on white).
  if (options.root) {
    parts.push(
      'body {\n  background-color: var(--salmon-surface-base);\n  color: var(--salmon-text-primary);\n}',
      '@media print {\n  body {\n    background-color: transparent;\n  }\n}',
    );
  }
  return `${parts.join('\n')}\n`;
}
