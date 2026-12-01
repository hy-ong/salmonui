// Balochi (Latin script) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Kaddá badal kanag',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pénal',
  instructions: 'Pénalá zurag hátirá Enter yá Space jan. Tiray kelli jág badal kanant, Shift gón tiray kellián kaddá badal kant, Enter yá Space ér kant, Escape bátel kant.',
  grabbed: 'Zurag but: {label}, rad {row}, satun {column}.',
  moved: 'Jág badal but: {label}, rad {row}, satun {column}.',
  resized: 'Kadd badal but: {label}, {width} × {height}.',
  dropped: 'Ér kanag but: {label}, rad {row}, satun {column}.',
  cancelled: 'Padá wati jágá at: {label}, rad {row}, satun {column}.',
});
