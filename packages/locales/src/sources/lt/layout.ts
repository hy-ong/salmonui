// Lithuanian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Duomenų nėra',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Keisti dydį',
  collapsePane: 'Suskleisti',
  expandPane: 'Išskleisti',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'skydelis',
  instructions: 'Paspauskite „Enter“ arba tarpo klavišą, kad paimtumėte skydelį. Rodyklių klavišais jis perkeliamas, „Shift“ ir rodyklių klavišais keičiamas jo dydis, „Enter“ arba tarpo klavišu padedamas, „Escape“ klavišu atšaukiama.',
  grabbed: 'Paimta: {label}, {row} eilutė, {column} stulpelis.',
  moved: 'Perkelta: {label}, {row} eilutė, {column} stulpelis.',
  resized: 'Pakeistas dydis: {label}, {width} × {height}.',
  dropped: 'Padėta: {label}, {row} eilutė, {column} stulpelis.',
  cancelled: 'Grąžinta: {label}, {row} eilutė, {column} stulpelis.',
});
