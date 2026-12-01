// Tuvan text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Хемчээлин өскертир',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Панельди тудуп алыр дээш Enter азы Space базыңар. Ок товчулары ону шилчидер, Shift болгаш ок товчулары хемчээлин өскертир, Enter азы Space ону салыр, Escape соксадыр.',
  grabbed: '{label}: туттунган, одуруг {row}, багана {column}.',
  moved: '{label}: шилчээн, одуруг {row}, багана {column}.',
  resized: '{label}: чаа хемчээли {width} × {height}.',
  dropped: '{label}: салдынган, одуруг {row}, багана {column}.',
  cancelled: '{label}: дедир чандырган, одуруг {row}, багана {column}.',
});
