// Slovak text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Žiadne údaje',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Zmeniť veľkosť',
  collapsePane: 'Zbaliť',
  expandPane: 'Rozbaliť',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions:
    'Panel uchopíte klávesom Enter alebo medzerníkom. Klávesmi so šípkami ho presuniete, klávesom Shift so šípkami zmeníte jeho veľkosť, klávesom Enter alebo medzerníkom ho umiestnite a klávesom Escape akciu zrušíte.',
  grabbed: 'Uchopené: {label}, riadok {row}, stĺpec {column}.',
  moved: 'Presunuté: {label}, riadok {row}, stĺpec {column}.',
  resized: 'Zmenená veľkosť: {label}, {width} × {height}.',
  dropped: 'Umiestnené: {label}, riadok {row}, stĺpec {column}.',
  cancelled: 'Vrátené späť: {label}, riadok {row}, stĺpec {column}.',
});
