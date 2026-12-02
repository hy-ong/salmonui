// Greenlandic (Kalaallisut) text of the @salmonui/layout families. Positions
// are written as "titarneq 2, kolonni 3", so no suffix follows a number.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Angissusia allanngortiguk',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paneli',
  instructions: 'Paneli tiguniarukku Enter imaluunniit Space tooruk. Tikkuutit nuussinermut atorneqarput, Shift tikkuutillu angissusiliinermut, Enter imaluunniit Space iliorarnermut, Escape taamaatitsinermut.',
  grabbed: '{label} tigusaavoq. Titarneq {row}, kolonni {column}.',
  moved: '{label} nuunneqarpoq. Titarneq {row}, kolonni {column}.',
  resized: '{label}: angissusia nutaaq {width} × {height}.',
  dropped: '{label} iliorarneqarpoq. Titarneq {row}, kolonni {column}.',
  cancelled: '{label} utertinneqarpoq. Titarneq {row}, kolonni {column}.',
});
