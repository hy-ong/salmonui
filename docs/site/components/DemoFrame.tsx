import Link from 'next/link';
import type { DemoMeta } from '../lib/catalog.mjs';
import { demoStylesheets } from '../lib/demo-styles';
import { demoHref } from '../lib/site';
import { InlineCode } from './InlineCode';
import { LazyDemo } from './LazyDemo';

/**
 * One demo with its title and description. The demo is server-rendered and
 * hydrates on demand (`LazyDemo`): near the viewport, on interaction, or at
 * once on its standalone page. A demo whose module imports a stylesheet the
 * site-wide styles leave out links it here (React hoists the link into the
 * head), so only the pages that embed such a demo load it.
 */
export function DemoFrame({ demo, standalone = false }: { demo: DemoMeta; standalone?: boolean }) {
  return (
    <section className="demo" data-demo-id={demo.id} aria-labelledby={`demo-${demo.id}-title`}>
      {demoStylesheets(demo).map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="demo" />
      ))}
      <header className="demo__header">
        <h2 id={`demo-${demo.id}-title`}>{demo.title}</h2>
        {standalone ? null : (
          <Link className="demo__open" href={demoHref(demo)}>
            Open demo
          </Link>
        )}
      </header>
      {demo.description ? <p className="demo__description">
          <InlineCode text={demo.description} />
        </p> : null}
      <div className="demo__stage">
        <LazyDemo id={demo.id} eager={standalone} />
      </div>
    </section>
  );
}
