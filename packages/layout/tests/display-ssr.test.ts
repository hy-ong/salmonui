// Server markup of the Layout display components:
// Container, Stack, Grid, EmptyState, Section, Card, Avatar, Timeline and List render
// complete HTML on the server. All but Avatar and EmptyState are pure server components
// (no hooks; tooling/checks/server-boundary.mjs asserts their graphs).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { createElement as h, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Avatar, AvatarGroup, initialsOf } from '@salmonui/layout/avatar';
import { Badge } from '@salmonui/notifications/badge';
import { Card, CardActions, CardBody, CardDescription, CardGrid, CardGridItem, CardHeader, CardMedia, CardSeparator, CardTitle } from '@salmonui/layout/card';
import { useConfig } from '@salmonui/core/config';
import { Compact, CompactAddon } from '@salmonui/layout/compact';
import { Container } from '@salmonui/layout/container';
import { EmptyState } from '@salmonui/layout/empty-state';
import { Grid, GridItem } from '@salmonui/layout/grid';
import { List, ListItem } from '@salmonui/layout/list';
import { PageContent, PageFooter, PageHeader, PageLayout } from '@salmonui/layout/page-layout';
import { Section } from '@salmonui/layout/section';
import { Stack, StackItem } from '@salmonui/layout/stack';
import { Table } from '@salmonui/layout/table';
import { Timeline, TimelineItem } from '@salmonui/layout/timeline';

// React 19 hoists an image preload <link> before the markup; it is not the component's output.
const html = (el: ReactElement) => renderToString(el).replace(/^(<link [^>]*>)+/, '');

describe('Avatar', () => {
  it('initials from the first and last word, locale-aware; children override; role img with the name', () => {
    assert.equal(initialsOf('Ada Lovelace'), 'AL');
    assert.equal(initialsOf('  grace   brewster murray hopper '), 'GH');
    assert.equal(initialsOf('Plato'), 'P');
    assert.equal(initialsOf('ılkay ince', 'tr'), 'Iİ');
    assert.equal(initialsOf(''), '');
    const out = html(h(Avatar, { name: 'Ada Lovelace' }));
    assert.equal(out, '<span role="img" aria-label="Ada Lovelace" class="salmon-avatar" data-size="md" data-shape="square" data-tone="neutral"><span class="salmon-avatar-fallback" aria-hidden="true">AL</span></span>');
    assert.match(html(h(Avatar, { name: 'Ada Lovelace' }, 'A')), /aria-hidden="true">A<\/span>/);
  });

  it('the image is rendered over the initials on the server (decorative alt; the name is on the root)', () => {
    const out = html(h(Avatar, { src: '/ada.png', alt: 'Ada', name: 'Ada Lovelace' }));
    assert.match(out, /^<span role="img" aria-label="Ada" class="salmon-avatar"/);
    assert.match(out, /<span class="salmon-avatar-fallback" aria-hidden="true">AL<\/span><img src="\/ada.png" alt="" class="salmon-avatar-image"\/>/);
  });

  it('fallback node without a name is decorative', () => {
    const out = html(h(Avatar, { fallback: h('svg', { className: 'icon' }) }));
    assert.match(out, /^<span aria-hidden="true" class="salmon-avatar"/);
    assert.match(out, /<svg class="icon"><\/svg>/);
  });

  it('size, shape and tone are data hooks with md / square / neutral defaults', () => {
    for (const size of ['xs', 'sm', 'md', 'lg', 'xl'] as const) assert.match(html(h(Avatar, { name: 'A', size })), new RegExp(`data-size="${size}"`));
    assert.match(html(h(Avatar, { name: 'A', shape: 'circle' })), /data-shape="circle"/);
    for (const tone of ['neutral', 'primary', 'info', 'success', 'warning', 'danger'] as const) assert.match(html(h(Avatar, { name: 'A', tone })), new RegExp(`data-tone="${tone}"`));
    assert.match(html(h(Avatar, { name: 'A', className: 'mine', style: { color: 'red' } })), /style="color:red" class="salmon-avatar mine"/);
  });

  it('a numeric size is a px size: it sets --salmon-avatar-size and no data-size, and keeps the style prop', () => {
    const out = html(h(Avatar, { name: 'Olivia', size: 22, style: { color: 'red' } }));
    assert.match(out, /style="--salmon-avatar-size:22px;color:red" class="salmon-avatar" data-shape="square"/);
    assert.doesNotMatch(out, /data-size/);
    assert.match(html(h(AvatarGroup, { max: 0, size: 28 }, h(Avatar, { name: 'A' }))), /style="--salmon-avatar-size:28px" class="salmon-avatar salmon-avatar-overflow"/);
  });

  it('AvatarGroup shows max avatars and a labelled +N avatar', () => {
    const out = html(h(AvatarGroup, { max: 2, 'aria-label': 'Team' }, ['Ada L', 'Bo K', 'Cy D', 'Di E'].map((n) => h(Avatar, { key: n, name: n }))));
    assert.match(out, /^<div role="group" aria-label="Team" class="salmon-avatar-group">/);
    assert.equal((out.match(/class="salmon-avatar"/g) ?? []).length, 2);
    assert.match(out, /role="img" aria-label="2 more" class="salmon-avatar salmon-avatar-overflow" data-size="md" data-shape="circle"/);
    assert.match(out, />\+2<\/span>/);
    const fr = html(h(AvatarGroup, { max: 1, localeText: { more: (n: number) => `${n} de plus` } }, h(Avatar, { name: 'A' }), h(Avatar, { name: 'B' })));
    assert.match(fr, /aria-label="1 de plus"/);
    assert.doesNotMatch(html(h(AvatarGroup, { max: 5 }, h(Avatar, { name: 'A' }))), /overflow/);
  });

  it('a circular overlay Badge wraps the Avatar on the server; the count and its label render', () => {
    const out = html(h(Badge, { content: 3, overlap: 'circular', label: '3 unread messages' }, h(Avatar, { name: 'Ada Lovelace', shape: 'circle' })));
    assert.match(out, /^<span class="salmon-badge-host" data-overlap="circular"><span role="img" aria-label="Ada Lovelace" class="salmon-avatar"/);
    assert.match(out, /<span class="salmon-badge"[^>]*aria-hidden="true"[^>]*>3<\/span><span class="salmon-visually-hidden">3 unread messages<\/span><\/span>$/);
    const dot = html(h(Badge, { dot: true, overlap: 'circular', placement: 'bottomEnd', label: 'Online', tone: 'success' }, h(Avatar, { name: 'Ada Lovelace', shape: 'circle' })));
    assert.match(dot, /data-placement="bottomEnd" data-overlap="circular"/);
    assert.match(dot, /data-dot="true"/);
    // Avatar and Badge stay independent families: neither stylesheet carries the other.
    const avatarCss = readFileSync(new URL('../dist/avatar.css', import.meta.url), 'utf8');
    assert.doesNotMatch(avatarCss, /salmon-badge/);
  });
});

describe('Container', () => {
  it('a frame around the box; the stylesheet steps the cap by default; maxWidth sets a fixed cap or turns it off', () => {
    assert.equal(html(h(Container, { id: 'page' }, 'x')), '<div class="salmon-container-frame"><div id="page" class="salmon-container">x</div></div>');
    assert.equal(html(h(Container, { maxWidth: 'none' }, 'x')), '<div class="salmon-container-frame"><div class="salmon-container" style="max-inline-size:none">x</div></div>');
    assert.equal(html(h(Container, { maxWidth: 960, className: 'p', style: { color: 'red' } })), '<div class="salmon-container-frame"><div class="salmon-container p" style="max-inline-size:960px;color:red"></div></div>');
  });
});

describe('Container fill', () => {
  it('fill marks the frame and the box', () => {
    assert.equal(html(h(Container, { fill: true }, 'x')), '<div class="salmon-container-frame" data-fill=""><div class="salmon-container" data-fill="">x</div></div>');
  });
});

describe('Stack', () => {
  it('defaults live in the CSS; props write data hooks; a number gap counts 0.25rem steps, a string is as is', () => {
    assert.equal(html(h(Stack, null, 'x')), '<div class="salmon-stack">x</div>');
    assert.equal(
      html(h(Stack, { direction: 'horizontal', gap: 6, align: 'center', justify: 'between', wrap: true, id: 's' })),
      '<div id="s" class="salmon-stack" style="gap:1.5rem" data-direction="horizontal" data-align="center" data-justify="between" data-wrap=""></div>',
    );
    assert.match(html(h(Stack, { gap: '12px', style: { color: 'red' } })), /style="gap:12px;color:red"/);
    assert.match(html(h(Stack, { gap: 0 })), /style="gap:0rem"/);
  });

  it('one-axis gaps, reversed wrap, a separator between children and another element', () => {
    assert.equal(html(h(Stack, { gap: 4, rowGap: 2, wrap: 'reverse', justify: 'evenly' })), '<div class="salmon-stack" style="row-gap:0.5rem;column-gap:1rem" data-justify="evenly" data-wrap="reverse"></div>');
    const dot = '<div class="salmon-stack-separator" aria-hidden="true">·</div>';
    assert.equal(html(h(Stack, { separator: '·' }, h('b', null, 'a'), null, h('b', null, 'c'))), `<div class="salmon-stack"><b>a</b>${dot}<b>c</b></div>`);
    assert.equal(html(h(Stack, { render: (props) => h('nav', props) }, 'x')), '<nav class="salmon-stack">x</nav>');
  });

  it('Stack.Item grow', () => {
    assert.equal(Stack.Item, StackItem);
    assert.equal(html(h(StackItem, { grow: true }, 'x')), '<div class="salmon-stack-item" data-grow="">x</div>');
    assert.equal(html(h(StackItem, null)), '<div class="salmon-stack-item"></div>');
  });
});

describe('Grid', () => {
  it('columns and gap write own variables; defaults live in the CSS', () => {
    assert.equal(html(h(Grid, null, 'x')), '<div class="salmon-grid">x</div>');
    assert.equal(html(h(Grid, { columns: 3, gap: 2 })), '<div class="salmon-grid" style="--salmon-grid-own-columns:3;--salmon-grid-own-gap:0.5rem"></div>');
  });

  it('a value per breakpoint fills the wider ones; numeric spans mark the cell', () => {
    assert.equal(
      html(h(Grid, { columns: { base: 1, lg: 3 }, columnGap: 2, justify: 'center' })),
      '<div class="salmon-grid" style="--salmon-grid-own-columns:1;--salmon-grid-own-columns-sm:1;--salmon-grid-own-columns-md:1;--salmon-grid-own-columns-lg:3;--salmon-grid-own-columns-xl:3;--salmon-grid-own-columns-2xl:3;--salmon-grid-own-column-gap:0.5rem" data-responsive="" data-justify="center"></div>',
    );
    assert.equal(html(h(GridItem, { span: 8, offset: 2, order: 1 })), '<div class="salmon-grid-item" style="--salmon-grid-own-span:8;--salmon-grid-own-offset:2;--salmon-grid-own-order:1" data-cells=""></div>');
  });

  it('Grid.Item grow and basis, and the breakpoints of a zero span', () => {
    assert.equal(html(h(GridItem, { grow: true })), '<div class="salmon-grid-item" style="--salmon-grid-own-grow:1;--salmon-grid-own-basis:0px" data-cells="" data-flex=""></div>');
    assert.match(html(h(GridItem, { basis: 200 })), /style="--salmon-grid-own-basis:200px" data-cells="" data-flex=""/);
    assert.match(html(h(GridItem, { span: { base: 0, md: 8, xl: 0 } })), /data-hidden="base sm xl 2xl"/);
    assert.match(html(h(GridItem, { span: 0 })), /data-hidden="base sm md lg xl 2xl"/);
  });

  it('Grid.Item span and align', () => {
    assert.equal(Grid.Item, GridItem);
    assert.equal(html(h(GridItem, { span: 'full', align: 'end' }, 'x')), '<div class="salmon-grid-item" data-span="full" data-align="end">x</div>');
  });
});

describe('Compact', () => {
  it('a group of joined children with addon cells', () => {
    assert.equal(
      html(h(Compact, { 'aria-label': 'Site', fullWidth: true }, h(CompactAddon, { size: 'sm' }, 'https://'))),
      '<div role="group" aria-label="Site" class="salmon-compact" data-orientation="horizontal" data-full-width=""><div class="salmon-compact-addon" data-size="sm">https://</div></div>',
    );
  });
});

describe('Compact size', () => {
  it('sizes the controls inside through the configuration and adds no element', () => {
    const Probe = () => useConfig().size ?? 'none';
    assert.match(html(h(Compact, { size: 'sm' }, h(Probe))), /data-orientation="horizontal">sm<\/div>$/);
    assert.match(html(h(Compact, null, h(Probe))), />none<\/div>$/);
  });
});

describe('PageLayout', () => {
  it('header, main and footer landmarks in a frame', () => {
    assert.equal(
      html(h(PageLayout, { minHeight: '100%' }, h(PageHeader, { sticky: true }, 'H'), h(PageContent, null, 'C'), h(PageFooter, null, 'F'))),
      '<div class="salmon-page-layout" style="min-block-size:100%"><header class="salmon-page-layout-header" data-sticky="">H</header><main class="salmon-page-layout-content">C</main><footer class="salmon-page-layout-footer">F</footer></div>',
    );
  });
});

describe('EmptyState', () => {
  it('draws an illustration and says "No data" by default; a title or an icon replaces them, image takes a URL or false', () => {
    assert.match(html(h(EmptyState, null)), /^<div class="salmon-empty-state"><div class="salmon-empty-state-icon" aria-hidden="true"><svg [^>]*>.*<\/svg><\/div><div class="salmon-empty-state-description">No data<\/div><\/div>$/);
    assert.equal(html(h(EmptyState, { title: 'No orders', image: false, size: 'sm' })), '<div class="salmon-empty-state" data-size="sm"><div class="salmon-empty-state-title">No orders</div></div>');
    assert.match(html(h(EmptyState, { image: '/empty.png' })), /aria-hidden="true"><img src="\/empty.png" alt=""\/><\/div>/);
  });

  it('renders the parts it gets; the icon is decorative', () => {
    assert.equal(
      html(h(EmptyState, { title: 'No orders', icon: h('svg'), action: h('button', null, 'New'), role: 'status' }, 'Create one.')),
      '<div role="status" class="salmon-empty-state"><div class="salmon-empty-state-icon" aria-hidden="true"><svg></svg></div><div class="salmon-empty-state-title">No orders</div><div class="salmon-empty-state-description">Create one.</div><div class="salmon-empty-state-action"><button>New</button></div></div>',
    );
  });
});

describe('Section', () => {
  it('a section with a heading title (h3 by default) and a description', () => {
    assert.equal(html(h(Section, null, 'x')), '<section class="salmon-section">x</section>');
    assert.equal(
      html(h(Section, { title: 'Payment', description: 'Paid by card.', id: 's' }, 'x')),
      '<section id="s" aria-labelledby="s-title" class="salmon-section"><h3 id="s-title" class="salmon-section-title">Payment</h3><p class="salmon-section-description">Paid by card.</p>x</section>',
    );
    assert.match(html(h(Section, { title: 'Lights', level: 2 })), /^<section aria-label="Lights" class="salmon-section"><h2 class="salmon-section-title">Lights<\/h2>/);
    assert.match(html(h(Section, { title: 'Lights', id: 's', 'aria-label': 'Status' })), /^<section id="s" aria-label="Status" class="salmon-section"><h3 id="s-title" class="salmon-section-title">/);
  });
});

describe('Table', () => {
  it('wraps a native table in a scroll frame and passes the props to the table', () => {
    assert.equal(
      html(h(Table, { 'aria-label': 'Lines', className: 'x' }, h('tbody', null, h('tr', null, h('td', null, 'a'))))),
      '<div class="salmon-table-scroll"><table aria-label="Lines" class="salmon-table x"><tbody><tr><td>a</td></tr></tbody></table></div>',
    );
    assert.match(html(h(Table, null, h('tbody'))), /^<div class="salmon-table-scroll"><table class="salmon-table"><tbody><\/tbody><\/table><\/div>$/);
  });
});

describe('Card', () => {
  const card = (props: Record<string, unknown> = {}) =>
    html(
      h(
        Card,
        props,
        h(CardHeader, { media: h(Avatar, { name: 'Ada Lovelace', shape: 'circle' }) }, h(CardTitle, null, 'Ada'), h(CardDescription, null, 'Mathematician')),
        h(CardMedia, { title: 'Analytical engine' }, h('img', { src: '/e.png', alt: '' })),
        h(CardBody, null, 'Body'),
        h(CardSeparator),
        h(CardActions, { orientation: 'vertical' }, h('button', { type: 'button' }, 'Share')),
      ),
    );

  it('a div root by default, render swaps the element, orientation hook', () => {
    assert.match(card(), /^<div class="salmon-card" data-orientation="vertical" data-salmon-frame="card">/);
    assert.match(card({ orientation: 'horizontal', className: 'x' }), /^<div class="salmon-card x" data-orientation="horizontal" data-salmon-frame="card">/);
    assert.match(card({ render: (p: object) => h('article', p) }), /^<article class="salmon-card" data-orientation="vertical" data-salmon-frame="card">/);
    assert.match(card({ render: (p: object) => h('a', { ...p, href: '/ada' }) }), /^<a class="salmon-card" data-orientation="vertical" data-salmon-frame="card" href="\/ada">/);
  });

  it('padding writes data-padding; none without the prop', () => {
    assert.match(card({ padding: 'lg' }), /^<div class="salmon-card" data-orientation="vertical" data-padding="lg" data-salmon-frame="card">/);
  });

  it('header with media, caption, title heading and description', () => {
    const out = card();
    assert.match(out, /<div class="salmon-card-header"><div class="salmon-card-header-media"><span role="img" aria-label="Ada Lovelace" class="salmon-avatar" data-size="md" data-shape="circle"/);
    assert.match(out, /<div class="salmon-card-header-caption"><h3 class="salmon-card-title">Ada<\/h3><p class="salmon-card-description">Mathematician<\/p><\/div>/);
    assert.match(html(h(CardTitle, { level: 2 }, 'T')), /^<h2 class="salmon-card-title">T<\/h2>$/);
  });

  it('body, media with a title overlay, actions, separator', () => {
    const out = card();
    assert.match(out, /<div class="salmon-card-media"><img src="\/e.png" alt=""\/><div class="salmon-card-media-title">Analytical engine<\/div><\/div>/);
    assert.match(out, /<div data-salmon-frame="body" class="salmon-card-body">Body<\/div><hr class="salmon-card-separator"\/>/);
    assert.match(out, /<div data-orientation="vertical" class="salmon-card-actions"><button type="button">Share<\/button><\/div>/);
    assert.match(html(h(CardActions)), /data-orientation="horizontal"/);
  });

  it('title, extra, cover and actions build the parts; loading replaces the body', () => {
    assert.equal(
      html(h(Card, { title: 'Orders', extra: 'All', actions: [h('button', null, 'Go')], variant: 'borderless', hoverable: true, inner: true }, 'Body')),
      '<div class="salmon-card" data-orientation="vertical" data-salmon-frame="card" data-variant="borderless" data-hoverable="" data-inner=""><div class="salmon-card-header"><div class="salmon-card-header-caption"><h3 class="salmon-card-title">Orders</h3></div><div class="salmon-card-header-extra">All</div></div><div data-salmon-frame="body" class="salmon-card-body">Body</div><div data-orientation="horizontal" class="salmon-card-actions"><button>Go</button></div></div>',
    );
    const out = html(h(Card, { loading: true }, 'Body'));
    assert.match(out, /^<div aria-busy="true" class="salmon-card"/);
    assert.match(out, /salmon-card-skeleton/);
    assert.doesNotMatch(out, /Body/);
  });

  it('Card.Grid cells', () => {
    assert.equal(html(h(CardGrid, { columns: 2 }, h(CardGridItem, null, 'a'))), '<div style="--salmon-card-own-columns:2" class="salmon-card-grid"><div data-hoverable="" class="salmon-card-grid-item">a</div></div>');
  });

  it('the parts are dot and flat exports', () => {
    assert.equal(Card.Header, CardHeader);
    assert.equal(Card.Actions, CardActions);
  });
});

describe('Timeline', () => {
  const items = [
    { content: 'Ordered', opposite: '09:00', tone: 'primary' as const, key: 'a' },
    { content: 'Shipped', opposite: '12:00', marker: h('svg', { className: 'truck' }), className: 'ship' },
    { content: 'Delivered', disabled: true },
  ];

  it('an ol of li items with opposite, marker, tone, className and disabled', () => {
    const out = html(h(Timeline, { items, 'aria-label': 'Order' }));
    assert.match(out, /^<ol aria-label="Order" class="salmon-timeline" data-orientation="vertical" data-align="end">/);
    assert.match(out, /<li class="salmon-timeline-item" data-tone="primary"><div class="salmon-timeline-opposite">09:00<\/div><div class="salmon-timeline-marker" aria-hidden="true"><span class="salmon-timeline-dot"><\/span><\/div><div class="salmon-timeline-content">Ordered<\/div><\/li>/);
    assert.match(out, /<li class="salmon-timeline-item ship" data-tone="neutral">.*<svg class="truck"><\/svg>/);
    assert.match(out, /<li class="salmon-timeline-item" data-tone="neutral" aria-disabled="true">/);
  });

  it('Timeline.Item children give the same markup; renderItem gets index, first and last', () => {
    const fromItems = html(h(Timeline, { items: [{ content: 'A', opposite: '1' }, { content: 'B' }] }));
    const fromChildren = html(h(Timeline, null, h(TimelineItem, { opposite: '1' }, 'A'), h(TimelineItem, null, 'B')));
    assert.equal(fromChildren, fromItems);
    const out = html(h(Timeline, { items, renderItem: (item: { content?: unknown }, s: { index: number; first: boolean; last: boolean }) => `${String(item.content)}:${s.index}:${s.first}:${s.last}` }));
    assert.match(out, /Ordered:0:true:false/);
    assert.match(out, /Delivered:2:false:true/);
  });

  it('orientation, align, reverse (DOM order) and className / style', () => {
    assert.match(html(h(Timeline, { items, orientation: 'horizontal', align: 'alternate' })), /data-orientation="horizontal" data-align="alternate"/);
    for (const align of ['start', 'end', 'alternate', 'alternateReverse'] as const) assert.match(html(h(Timeline, { items, align })), new RegExp(`data-align="${align}"`));
    const out = html(h(Timeline, { items, reverse: true, className: 'x', style: { maxWidth: 300 } }));
    assert.ok(out.indexOf('Delivered') < out.indexOf('Ordered'));
    assert.match(out, /style="max-width:300px" class="salmon-timeline x"/);
    assert.equal(Timeline.Item, TimelineItem);
  });
});

describe('List', () => {
  it('ul / ol with salmon-list classes, composing Avatar', () => {
    const out = html(h(List, { 'aria-label': 'People' }, h(ListItem, null, h(Avatar, { name: 'Ada Lovelace', size: 'sm' }), 'Ada', h('span', { className: 'salmon-list-item-description' }, 'Mathematician'))));
    assert.match(out, /^<ul aria-label="People" class="salmon-list"><li class="salmon-list-item"><span role="img" aria-label="Ada Lovelace" class="salmon-avatar" data-size="sm"/);
    assert.match(html(h(List, { ordered: true, className: 'x' }, h(ListItem, null, 'a'))), /^<ol class="salmon-list x"><li class="salmon-list-item">a<\/li><\/ol>$/);
    assert.equal(List.Item, ListItem);
  });
});

describe('stylesheets', () => {
  it('each family has a self-contained stylesheet with logical properties, included in styles.css', () => {
    const all = readFileSync(new URL('../dist/styles.css', import.meta.url), 'utf8');
    for (const name of ['container', 'page-layout', 'stack', 'compact', 'grid', 'empty-state', 'section', 'table', 'card', 'avatar', 'timeline', 'list', 'typography', 'statistic', 'descriptions', 'divider', 'image', 'result', 'watermark', 'masonry']) {
      const css = readFileSync(new URL(`../dist/${name}.css`, import.meta.url), 'utf8');
      assert.match(css, new RegExp(`\\.salmon-${name}\\b`));
      assert.doesNotMatch(css, /@import/);
      assert.doesNotMatch(css, /(?<![-\w])(left|right|margin-left|margin-right|padding-left|padding-right)\s*:/, name);
      // Each module sits in its cascade layer: the aggregate holds the source module.
      assert.ok(all.includes(readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8')), `${name}.css is in styles.css`);
    }
  });
});
