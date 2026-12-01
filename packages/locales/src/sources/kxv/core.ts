// Kuvi (Latin script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// "start" and "end" are logical edges: Kuvi in Latin script is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'upar dhār',
  bottom: 'tal dhār',
  start: 'bām dhār',
  end: 'ḍāhān dhār',
  topStart: 'upar bām koṇ',
  topEnd: 'upar ḍāhān koṇ',
  bottomStart: 'tal bām koṇ',
  bottomEnd: 'tal ḍāhān koṇ',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ī kshetra jarurī.',
  validationMin: 'Dayākari mulya lekhā kimu: nyuntam {0}.',
  validationMax: 'Dayākari mulya lekhā kimu: adhikatam {0}.',
  validationRange: 'Dayākari mulya lekhā kimu: {0} – {1}.',
  validationMinLength: 'Dayākari nyuntam {0} akhyar lekhā kimu.',
  validationMaxLength: 'Dayākari adhikatam {0} akhyar lekhā kimu.',
  validationRangeLength: 'Dayākari {0} – {1} akhyar lekhā kimu.',
  validationNumber: 'Dayākari saṭhik sankhyā lekhā kimu.',
  validationDigits: 'Dayākari kebal ank lekhā kimu.',
  validationEmail: 'Dayākari saṭhik imel ṭhikanā lekhā kimu.',
  validationUrl: 'Dayākari saṭhik URL lekhā kimu.',
  validationDate: 'Dayākari saṭhik tārikh lekhā kimu.',
  validationDateIso: 'Dayākari saṭhik tārikh (ISO) lekhā kimu.',
  validationCreditcard: 'Dayākari saṭhik kreḍiṭ kārḍ sankhyā lekhā kimu.',
  validationTel: 'Dayākari saṭhik phōn sankhyā lekhā kimu.',
  validationPattern: 'Dayākari saṭhik mulya lekhā kimu.',
  validationValidate: 'Dayākari saṭhik mulya lekhā kimu.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Band kimu',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nuā sthān: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nuā ākār: ${size.width} × ${size.height}`,
  resize: 'Ākār badal kimu',
  resizeEdge: (edge: string): string => `Ākār badal kimu (${EDGES[edge] ?? edge})`,
});
