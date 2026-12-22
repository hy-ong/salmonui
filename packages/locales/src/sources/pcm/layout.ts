// Nigerian Pidgin text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'No data dey',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Change di size',
  collapsePane: 'Fold am',
  expandPane: 'Open am',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Press Enter or Space to carry di panel. Di arrow keys go move am, Shift plus di arrow keys go change di size, Enter or Space go drop am, Escape go cancel am.',
  grabbed: 'You don carry {label} for row {row}, column {column}.',
  moved: '{label} don move go row {row}, column {column}.',
  resized: '{label} size don change to {width} by {height}.',
  dropped: 'You don drop {label} for row {row}, column {column}.',
  cancelled: '{label} don go back to row {row}, column {column}.',
});
