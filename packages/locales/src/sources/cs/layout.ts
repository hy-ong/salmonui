// cs text of the @salmonui/layout families (see ../cs.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopírovat',
  copied: 'Zkopírováno',
  expand: 'Rozbalit',
  collapse: 'Sbalit',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Žádná data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Změnit velikost',
  collapsePane: 'Sbalit',
  expandPane: 'Rozbalit',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Stisknutím klávesy Enter nebo mezerníku panel uchopíte. Klávesy se šipkami ho přesouvají, Shift se šipkami mění velikost, Enter nebo mezerník panel umístí, Esc akci zruší.',
  grabbed: 'Uchopen panel: {label}. Řádek {row}, sloupec {column}.',
  moved: 'Přesunut panel: {label}. Řádek {row}, sloupec {column}.',
  resized: 'Změněna velikost panelu: {label}. Nová velikost: {width} × {height}.',
  dropped: 'Umístěn panel: {label}. Řádek {row}, sloupec {column}.',
  cancelled: 'Vrácen na původní místo panel: {label}. Řádek {row}, sloupec {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Náhled',
  close: 'Zavřít',
  previous: 'Předchozí',
  next: 'Další',
  zoomIn: 'Přiblížit',
  zoomOut: 'Oddálit',
  rotateLeft: 'Otočit doleva',
  rotateRight: 'Otočit doprava',
  flipHorizontal: 'Překlopit vodorovně',
  flipVertical: 'Překlopit svisle',
  reset: 'Obnovit',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Úspěch',
  error: 'Chyba',
  info: 'Informace',
  warning: 'Varování',
  notFound: 'Stránka nenalezena',
  forbidden: 'Přístup odepřen',
  serverError: 'Chyba serveru',
});
