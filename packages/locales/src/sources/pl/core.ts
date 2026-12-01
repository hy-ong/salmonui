// pl text of the @salmonui/core families (see ../pl.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'To pole jest wymagane.',
  validationMin: 'Wprowadź wartość większą lub równą {0}.',
  validationMax: 'Wprowadź wartość mniejszą lub równą {0}.',
  validationRange: 'Wprowadź wartość z zakresu od {0} do {1}.',
  validationMinLength: 'Minimalna liczba znaków: {0}.',
  validationMaxLength: 'Maksymalna liczba znaków: {0}.',
  validationRangeLength: 'Dozwolona liczba znaków: od {0} do {1}.',
  validationNumber: 'Wprowadź prawidłową liczbę.',
  validationDigits: 'Wprowadź tylko cyfry.',
  validationEmail: 'Wprowadź prawidłowy adres e-mail.',
  validationUrl: 'Wprowadź prawidłowy adres URL.',
  validationDate: 'Wprowadź prawidłową datę.',
  validationDateIso: 'Wprowadź prawidłową datę (ISO).',
  validationCreditcard: 'Wprowadź prawidłowy numer karty kredytowej.',
  validationTel: 'Wprowadź prawidłowy numer telefonu.',
  validationPattern: 'Wprowadź poprawną wartość.',
  validationValidate: 'Wprowadź poprawną wartość.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zamknij',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nowe położenie: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nowy rozmiar: ${size.width} × ${size.height}`,
  resize: 'Zmień rozmiar',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Zmień rozmiar (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'górna krawędź', bottom: 'dolna krawędź', start: 'lewa krawędź', end: 'prawa krawędź', topStart: 'lewy górny róg', topEnd: 'prawy górny róg', bottomStart: 'lewy dolny róg', bottomEnd: 'prawy dolny róg' };
