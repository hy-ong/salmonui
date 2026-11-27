// One API reference symbol page, rendered at
// `/docs/reference/<pkg>/<symbol>` for the root entry and
// `/docs/reference/<pkg>/<entry>/<symbol>` otherwise. Server component.
import {
  componentProps,
  entrySpecifier,
  getSymbolPages,
  groupByKind,
  importLine,
  kindLabel,
  summaryText,
  type SymbolPage,
  type SymbolPages,
} from '../lib/api-reference';
import { lastModifiedOf, packageSources } from '../lib/page-sources';
import { fitDescription, pageMetadata } from '../lib/seo';
import { articlePageJsonLd } from '../lib/structured-data';
import { ApiSymbol, KindBadge } from './ApiSymbol';
import { Breadcrumbs, MarkdownLink } from './DocChrome';
import { JsonLd } from './JsonLd';
import { entryCrumbs } from './ReferenceEntry';

/** How many symbol pages share a name per specifier and per package, for `symbolTitles`. */
const nameCounts = new WeakMap<SymbolPages, { bySpecifier: Map<string, number>; byPackage: Map<string, number> }>();

function countsOf(pages: SymbolPages) {
  let counts = nameCounts.get(pages);
  if (!counts) {
    counts = { bySpecifier: new Map(), byPackage: new Map() };
    for (const page of pages.pages) {
      const specifier = `${entrySpecifier(page.pkg, page.entry)}\u0000${page.symbol.name}`;
      const pkg = `${page.pkg.name}\u0000${page.symbol.name}`;
      counts.bySpecifier.set(specifier, (counts.bySpecifier.get(specifier) ?? 0) + 1);
      counts.byPackage.set(pkg, (counts.byPackage.get(pkg) ?? 0) + 1);
    }
    nameCounts.set(pages, counts);
  }
  return counts;
}

/**
 * Title candidates of a symbol page, for `pickTitle`: `<name> – <specifier>`,
 * then `<name> – <package>` when no other page of the package has the name.
 * The kind is added only when one specifier exports two pages of that name
 * (a component and a type, say).
 */
export function symbolTitles({ pkg, entry, symbol }: Pick<SymbolPage, 'pkg' | 'entry' | 'symbol'>, pages: SymbolPages = getSymbolPages()): string[] {
  const specifier = entrySpecifier(pkg, entry);
  const counts = countsOf(pages);
  const name = (counts.bySpecifier.get(`${specifier}\u0000${symbol.name}`) ?? 0) > 1 ? `${symbol.name} ${kindLabel(symbol.kind)}` : symbol.name;
  const titles = [`${name} – ${specifier}`];
  if (specifier !== pkg.name && (counts.byPackage.get(`${pkg.name}\u0000${symbol.name}`) ?? 0) <= 1) titles.push(`${name} – ${pkg.name}`);
  return titles;
}

/** The page headline (`<name> <kind>: <specifier>`) and a description from the summary. */
export function symbolText({ pkg, entry, symbol }: Pick<SymbolPage, 'pkg' | 'entry' | 'symbol'>) {
  const specifier = entrySpecifier(pkg, entry);
  const kind = kindLabel(symbol.kind);
  const summary = summaryText(symbol, 1000);
  const lead = `The ${symbol.name} ${kind} of ${specifier}`;
  const rest = summary === '' ? `its TypeScript signature${symbol.members?.length ? ', members' : ''}, docs and import line.` : summary;
  return {
    title: `${symbol.name} ${kind}: ${specifier}`,
    description: fitDescription(`${lead}: ${rest}`, [`Part of the Salmon UI API reference for React 19.`]),
  };
}

export function referenceSymbolMetadata(page: SymbolPage) {
  return pageMetadata({ title: symbolTitles(page), description: symbolText(page).description, path: page.href, kind: 'reference', markdownPath: `${page.href}.md` });
}

/** Previous and next symbol pages in the home entry's index order. */
function neighbors(page: SymbolPage): { prev?: SymbolPage | undefined; next?: SymbolPage | undefined } {
  const pages = getSymbolPages();
  const order = groupByKind(page.entry.symbols)
    .flatMap((group) => group.symbols)
    .map((symbol) => pages.pageOf(page.pkg, page.entry, symbol.name)!)
    .filter((candidate) => candidate.entry === page.entry);
  const index = order.indexOf(page);
  return { prev: order[index - 1], next: order[index + 1] };
}

export function ReferenceSymbol({ page }: { page: SymbolPage }) {
  const { pkg, entry, symbol, href } = page;
  const crumbs = [...entryCrumbs(pkg, entry, false), { title: symbol.name }];
  const { title, description } = symbolText(page);
  const jsonLd = articlePageJsonLd({ headline: title, description, path: href, dateModified: lastModifiedOf(packageSources(pkg.slug)) }, crumbs);
  const propsSymbol = componentProps(symbol, entry);
  const props = propsSymbol ? { symbol: propsSymbol, href: getSymbolPages().pageOf(pkg, entry, propsSymbol.name)!.href } : undefined;
  const { prev, next } = neighbors(page);
  return (
    <article className="doc api-entry api-symbol-page">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={crumbs} />
      <MarkdownLink path={href} />
      <p className="doc__category">
        API reference: <code>{entrySpecifier(pkg, entry)}</code>
      </p>
      <h1 className="api-symbol__title">
        <code>{symbol.name}</code>
        <KindBadge kind={symbol.kind} />
      </h1>
      <pre className="code-block api-entry__import">
        <code>{importLine(page)}</code>
      </pre>
      {page.alsoFrom.length > 0 ? (
        <p className="api-symbol__also">
          Also exported from{' '}
          {page.alsoFrom.map((other, index) => (
            <span key={other.slug}>
              {index > 0 ? ', ' : null}
              <code>{entrySpecifier(pkg, other)}</code>
            </span>
          ))}
          .
        </p>
      ) : null}
      <ApiSymbol symbol={symbol} props={props} sourceDir={`packages/${pkg.slug}/src`} />
      {prev || next ? (
        <nav className="docs-prevnext" aria-label="Previous and next symbols">
          {prev ? (
            <a href={prev.href} rel="prev" className="docs-prevnext__prev">
              <span>Previous</span> {prev.symbol.name}
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a href={next.href} rel="next" className="docs-prevnext__next">
              <span>Next</span> {next.symbol.name}
            </a>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
