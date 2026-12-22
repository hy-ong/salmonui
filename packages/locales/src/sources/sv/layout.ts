// sv text of the @salmonui/layout families (see ../sv.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopiera',
  copied: 'Kopierat',
  expand: 'Expandera',
  collapse: 'Dölj',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Inga data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ändra storlek',
  collapsePane: 'Dölj',
  expandPane: 'Expandera',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Tryck på Enter eller blanksteg för att plocka upp panelen. Piltangenterna flyttar den, Skift med piltangenterna ändrar storlek, Enter eller blanksteg släpper den och Esc avbryter.',
  grabbed: '{label}: panelen har plockats upp på rad {row}, kolumn {column}.',
  moved: '{label}: panelen har flyttats till rad {row}, kolumn {column}.',
  resized: '{label}: panelens storlek har ändrats till {width} × {height}.',
  dropped: '{label}: panelen har släppts på rad {row}, kolumn {column}.',
  cancelled: '{label}: panelen har återgått till rad {row}, kolumn {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Förhandsgranska',
  close: 'Stäng',
  previous: 'Föregående',
  next: 'Nästa',
  zoomIn: 'Zooma in',
  zoomOut: 'Zooma ut',
  rotateLeft: 'Rotera åt vänster',
  rotateRight: 'Rotera åt höger',
  flipHorizontal: 'Vänd horisontellt',
  flipVertical: 'Vänd vertikalt',
  reset: 'Återställ',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Lyckades',
  error: 'Fel',
  info: 'Information',
  warning: 'Varning',
  notFound: 'Sidan hittades inte',
  forbidden: 'Åtkomst nekad',
  serverError: 'Serverfel',
});
