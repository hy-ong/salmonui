// Hindi (Latin script) text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Koi data nahin',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Size badlein',
  collapsePane: 'Collapse karein',
  expandPane: 'Expand karein',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Panel uthaane ke liye Enter ya Space dabaayein. Arrow keys se ise khiskaayein, Shift ke saath arrow keys se size badlein, Enter ya Space se drop karein, Escape se cancel karein.',
  grabbed: 'Panel uthaaya gaya: {label}, row {row}, column {column}.',
  moved: 'Panel khiskaaya gaya: {label}, row {row}, column {column}.',
  resized: 'Panel ka size badla gaya: {label}, {width} × {height}.',
  dropped: 'Panel drop kiya gaya: {label}, row {row}, column {column}.',
  cancelled: 'Panel waapas rakha gaya: {label}, row {row}, column {column}.',
});
