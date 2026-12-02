// Kabyle text of the @salmonui/layout families. The announcements speak to
// the user in the second person, which Kabyle does not mark for gender in
// these verb forms, so the panel label needs no agreement.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Beddel tiddi',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'agalis',
  instructions: 'Sit ɣef Enter neɣ Space akken ad teṭṭfeḍ agalis. Tisura n tnila ad t-smuttint, Shift d tisura n tnila ad as-beddlent tiddi, Enter neɣ Space ad t-sersent, Escape ad isefsex.',
  grabbed: 'Teṭṭfeḍ {label} deg yizirig {row}, tagejdit {column}.',
  moved: 'Tesmuttiḍ {label} ɣer yizirig {row}, tagejdit {column}.',
  resized: 'Tiddi tamaynut n {label}: {width} × {height}.',
  dropped: 'Tserseḍ {label} deg yizirig {row}, tagejdit {column}.',
  cancelled: 'Tasmutti tettwasefsex. {label}: izirig {row}, tagejdit {column}.',
});
