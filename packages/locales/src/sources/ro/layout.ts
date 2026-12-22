// Romanian text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copiază',
  copied: 'Copiat',
  expand: 'Extinde',
  collapse: 'Restrânge',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Redimensionează',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panou',
  instructions:
    'Apăsați Enter sau Spațiu pentru a prelua panoul. Tastele săgeată îl mută, Shift împreună cu tastele săgeată îl redimensionează, Enter sau Spațiu îl plasează, iar Escape anulează.',
  grabbed: 'Panou preluat: {label}, rândul {row}, coloana {column}.',
  moved: 'Panou mutat: {label}, rândul {row}, coloana {column}.',
  resized: 'Panou redimensionat: {label}, {width} pe {height}.',
  dropped: 'Panou plasat: {label}, rândul {row}, coloana {column}.',
  cancelled: 'Panou readus la poziția inițială: {label}, rândul {row}, coloana {column}.',
});
