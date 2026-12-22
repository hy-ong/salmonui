# @salmonui/layout

Container, PageLayout, Stack, Compact, Grid, EmptyState, Section, Table, Splitter, Card, Avatar, Timeline, List, Divider, Descriptions, Statistic, Typography, DashboardLayout, Image, Result, Watermark, Masonry, Affix and BorderBeam for Salmon UI.

```sh
npm install @salmonui/layout @salmonui/core react react-dom
```

`react` and `react-dom` `>=19` are peer dependencies. ESM only.
Every `@salmonui/*` package of an application must resolve to the same
version (they are released together and exact-pinned to each other);
`@salmonui/core` warns in development when a second copy loads.

```tsx
import { Container } from '@salmonui/layout/container';
import { Stack } from '@salmonui/layout/stack';
import { Grid } from '@salmonui/layout/grid';
import { EmptyState } from '@salmonui/layout/empty-state';
import { Section } from '@salmonui/layout/section';
import { Table } from '@salmonui/layout/table';
import { Splitter, SplitterPane } from '@salmonui/layout/splitter';
import { Card, CardHeader, CardBody } from '@salmonui/layout/card';
import { DashboardLayout, DashboardLayoutPanel } from '@salmonui/layout/dashboard-layout';
```

Import the theme stylesheet once per application, then the
stylesheet of each family you use:

```tsx
import '@salmonui/core/styles.css'; // the theme, once per application
import '@salmonui/layout/splitter/styles.css';
```

Each family has its own `@salmonui/layout/<family>/styles.css`.
A family stylesheet carries its own rules and those of every family and shared
module it renders, so it is the only stylesheet that family needs.

Public entry points:

- `@salmonui/layout/container`
- `@salmonui/layout/page-layout`
- `@salmonui/layout/stack`
- `@salmonui/layout/compact`
- `@salmonui/layout/grid`
- `@salmonui/layout/empty-state`
- `@salmonui/layout/section`
- `@salmonui/layout/table`
- `@salmonui/layout/splitter`
- `@salmonui/layout/card`
- `@salmonui/layout/avatar`
- `@salmonui/layout/timeline`
- `@salmonui/layout/list`
- `@salmonui/layout/divider`
- `@salmonui/layout/descriptions`
- `@salmonui/layout/statistic`
- `@salmonui/layout/typography`
- `@salmonui/layout/dashboard-layout`
- `@salmonui/layout/image`
- `@salmonui/layout/result`
- `@salmonui/layout/watermark`
- `@salmonui/layout/masonry`
- `@salmonui/layout/use-breakpoint`
- `@salmonui/layout/affix`
- `@salmonui/layout/border-beam`

## Documentation

- Component guides and API reference: <https://salmonui.dev>

## License

MIT
