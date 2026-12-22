// Upper Sorbian text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopěrować',
  copied: 'Kopěrowane',
  expand: 'Pokazać',
  collapse: 'Schować',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Wulkosć změnić',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'wokno',
  instructions:
    'Enter abo mjezerowa tasta wokno zběhnje. Šipkowe tasty jo přesuwaja, Umsch ze šipkowymi tastami jeho wulkosć změni, Enter abo mjezerowa tasta jo wotkładźe, Escape přetorhnje.',
  grabbed: '{label}: zběhnjene, linka {row}, špalta {column}.',
  moved: '{label}: přesunjene, linka {row}, špalta {column}.',
  resized: '{label}: nowa wulkosć {width} × {height}.',
  dropped: '{label}: wotkładźene, linka {row}, špalta {column}.',
  cancelled: '{label}: wróćene, linka {row}, špalta {column}.',
});
