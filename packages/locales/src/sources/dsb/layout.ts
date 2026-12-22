// Lower Sorbian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Žedne daty',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Wjelikosć změniś',
  collapsePane: 'Schowaś',
  expandPane: 'Pokazaś',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'wobceŕk',
  instructions: 'Tłocćo Enter abo proznu tastu, aby wobceŕk zapśimjeł. Šypkowe tasty jen pśesuwaju, Umsch ze šypkoweju tastu změnja jogo wjelikosć, Enter abo prozna tasta jen pušća, Esc pśesuwanje pśetergnjo.',
  grabbed: 'Zapśimjone: {label}, smužka {row}, słup {column}.',
  moved: 'Pśesunjone: {label}, smužka {row}, słup {column}.',
  resized: 'Wjelikosć jo změnjona: {label}, {width} × {height}.',
  dropped: 'Pušćone: {label}, smužka {row}, słup {column}.',
  cancelled: 'Slědk stajone: {label}, smužka {row}, słup {column}.',
});
