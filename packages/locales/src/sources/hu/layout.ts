// Hungarian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Másolás',
  copied: 'Másolva',
  expand: 'Kibontás',
  collapse: 'Összecsukás',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Nincs adat',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Átméretezés',
  collapsePane: 'Összecsukás',
  expandPane: 'Kibontás',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'A panel felvételéhez nyomja meg az Enter vagy a szóköz billentyűt. A nyílbillentyűkkel áthelyezheti, a Shift és a nyílbillentyűk együttes használatával átméretezheti, az Enter vagy a szóköz billentyűvel leteheti, az Escape billentyűvel pedig visszavonhatja a műveletet.',
  grabbed: '{label} felvéve: {row}. sor, {column}. oszlop.',
  moved: '{label} áthelyezve: {row}. sor, {column}. oszlop.',
  resized: '{label} átméretezve: {width} × {height}.',
  dropped: '{label} letéve: {row}. sor, {column}. oszlop.',
  cancelled: '{label} visszakerült az eredeti helyére: {row}. sor, {column}. oszlop.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Előnézet',
  close: 'Bezárás',
  previous: 'Előző',
  next: 'Következő',
  zoomIn: 'Nagyítás',
  zoomOut: 'Kicsinyítés',
  rotateLeft: 'Forgatás balra',
  rotateRight: 'Forgatás jobbra',
  flipHorizontal: 'Vízszintes tükrözés',
  flipVertical: 'Függőleges tükrözés',
  reset: 'Visszaállítás',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Siker',
  error: 'Hiba',
  info: 'Információ',
  warning: 'Figyelmeztetés',
  notFound: 'Az oldal nem található',
  forbidden: 'Hozzáférés megtagadva',
  serverError: 'Kiszolgálóhiba',
});
