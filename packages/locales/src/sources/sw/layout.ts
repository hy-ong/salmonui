// Swahili text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Nakili',
  copied: 'Imenakiliwa',
  expand: 'Panua',
  collapse: 'Kunja',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Badilisha ukubwa',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paneli',
  instructions: 'Bonyeza Enter au Space ili uchukue paneli. Vitufe vya mishale huisogeza, Shift pamoja na vitufe vya mishale hubadilisha ukubwa wake, Enter au Space huiweka chini, Escape hughairi.',
  grabbed: 'Paneli imechukuliwa: {label}, safu mlalo ya {row}, safu wima ya {column}.',
  moved: 'Paneli imesogezwa: {label}, safu mlalo ya {row}, safu wima ya {column}.',
  resized: 'Ukubwa wa paneli umebadilishwa: {label}, {width} kwa {height}.',
  dropped: 'Paneli imewekwa: {label}, safu mlalo ya {row}, safu wima ya {column}.',
  cancelled: 'Paneli imerudishwa: {label}, safu mlalo ya {row}, safu wima ya {column}.',
});
