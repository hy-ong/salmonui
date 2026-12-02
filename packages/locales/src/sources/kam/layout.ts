// Kamba (Kikamba) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Alyũla ũnene',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'kĩlungu',
  instructions: 'Kĩnya Enter kana Space kwosa kĩlungu. Mbatani sya mĩvĩ syĩthamasya, Shift vamwe na mbatani sya mĩvĩ syĩalyũla ũnene, Enter kana Space syĩkĩtũlya, Escape yĩeka.',
  grabbed: '{label} kyosuwa. Mũsitali: {row}, kolamu: {column}.',
  moved: '{label} kyathamwa. Mũsitali: {row}, kolamu: {column}.',
  resized: '{label}: ũnene mweũ {width} × {height}.',
  dropped: '{label} kyatũlwa. Mũsitali: {row}, kolamu: {column}.',
  cancelled: '{label} kyatũngwa. Mũsitali: {row}, kolamu: {column}.',
});
