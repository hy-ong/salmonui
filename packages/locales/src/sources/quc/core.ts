// K'iche' text of the @salmonui/core families (ALMG spelling, Guatemala).
// K'iche' has no plural forms in CLDR, so plural texts have `other` only.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: "Rajawaxik we k'olib'al ri'.",
  validationMin: "Chatz'ib'aj jun rajil ri nim on junam ruk' {0}.",
  validationMax: "Chatz'ib'aj jun rajil ri ch'uti'n on junam ruk' {0}.",
  validationRange: "Chatz'ib'aj jun rajil chi kixo'l {0} xuquje' {1}.",
  validationMinLength: { other: "Chatz'ib'aj {0} tz'ib' on k'i chik." },
  validationMaxLength: { other: "Man katz'ib'aj ta k'i chuwach {0} tz'ib'." },
  validationRangeLength: { other: "Chatz'ib'aj jun rajil ruk' {0} k'a {1} tz'ib'." },
  validationNumber: "Chatz'ib'aj jun ajilab'al ri utz.",
  validationDigits: "Xaq xuwi ajilab'al chatz'ib'aj.",
  validationEmail: "Chatz'ib'aj jun correo electrónico ri utz.",
  validationUrl: "Chatz'ib'aj jun URL ri utz.",
  validationDate: "Chatz'ib'aj jun q'ij ri utz.",
  validationDateIso: "Chatz'ib'aj jun q'ij ri utz (ISO).",
  validationCreditcard: "Chatz'ib'aj jun ajilab'al rech tarjeta de crédito ri utz.",
  validationTel: "Chatz'ib'aj jun ajilab'al rech teléfono ri utz.",
  validationPattern: "Chatz'ib'aj jun rajil ri qas utz.",
  validationValidate: "Chatz'ib'aj jun rajil ri qas utz.",
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: "chikaj",
  bottom: "chuxe'",
  start: "pa moxq'ab'",
  end: "pa wikiq'ab'",
  topStart: "chikaj pa moxq'ab'",
  topEnd: "chikaj pa wikiq'ab'",
  bottomStart: "chuxe' pa moxq'ab'",
  bottomEnd: "chuxe' pa wikiq'ab'",
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: "Chatz'apij",
  moved: (position: { readonly x: number; readonly y: number }): string => `Xsilob'ax pa ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Xjalk'atij unimal: ${size.width} x ${size.height}`,
  resize: "Chajala' unimal",
  resizeEdge: (edge: string): string => `Chajala' unimal (${EDGES[edge] ?? edge})`,
});
