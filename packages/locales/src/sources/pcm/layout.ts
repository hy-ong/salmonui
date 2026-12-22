// Nigerian Pidgin text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copy am',
  copied: 'Don copy am',
  expand: 'Open am',
  collapse: 'Fold am',
});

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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'See how e go look',
  close: 'Close am',
  previous: 'Di one before',
  next: 'Di next one',
  zoomIn: 'Make am big',
  zoomOut: 'Make am small',
  rotateLeft: 'Turn am go left',
  rotateRight: 'Turn am go right',
  flipHorizontal: 'Flip am left and right',
  flipVertical: 'Flip am up and down',
  reset: 'Return am to how e be',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'E work',
  error: 'E get error',
  info: 'Informashon',
  warning: 'Warnin',
  notFound: 'We no find di page',
  forbidden: 'Dem no gri you enta',
  serverError: 'Server error',
});
