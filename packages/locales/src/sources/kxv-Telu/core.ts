// Kuvi (Telugu script) text of the @salmonui/core families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

// "start" and "end" are logical edges: Kuvi in Telugu script is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ఉపర్ ధార్',
  bottom: 'తల్ ధార్',
  start: 'బామ్ ధార్',
  end: 'డాహాన్ ధార్',
  topStart: 'ఉపర్ బామ్ కొణ్',
  topEnd: 'ఉపర్ డాహాన్ కొణ్',
  bottomStart: 'తల్ బామ్ కొణ్',
  bottomEnd: 'తల్ డాహాన్ కొణ్',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ఈ క్షెత్ర జరురీ.',
  validationMin: 'దయాకరి ముల్య లెఖా కిము: న్యుంతమ్ {0}.',
  validationMax: 'దయాకరి ముల్య లెఖా కిము: అధికతమ్ {0}.',
  validationRange: 'దయాకరి ముల్య లెఖా కిము: {0} – {1}.',
  validationMinLength: 'దయాకరి న్యుంతమ్ {0} అఖ్యర్ లెఖా కిము.',
  validationMaxLength: 'దయాకరి అధికతమ్ {0} అఖ్యర్ లెఖా కిము.',
  validationRangeLength: 'దయాకరి {0} – {1} అఖ్యర్ లెఖా కిము.',
  validationNumber: 'దయాకరి సఠిక్ సంఖ్యా లెఖా కిము.',
  validationDigits: 'దయాకరి కెబల్ అంక్ లెఖా కిము.',
  validationEmail: 'దయాకరి సఠిక్ ఇమెల్ ఠికనా లెఖా కిము.',
  validationUrl: 'దయాకరి సఠిక్ URL లెఖా కిము.',
  validationDate: 'దయాకరి సఠిక్ తారిఖ్ లెఖా కిము.',
  validationDateIso: 'దయాకరి సఠిక్ తారిఖ్ (ISO) లెఖా కిము.',
  validationCreditcard: 'దయాకరి సఠిక్ క్రెడిట్ కార్డ్ సంఖ్యా లెఖా కిము.',
  validationTel: 'దయాకరి సఠిక్ ఫోన్ సంఖ్యా లెఖా కిము.',
  validationPattern: 'దయాకరి సఠిక్ ముల్య లెఖా కిము.',
  validationValidate: 'దయాకరి సఠిక్ ముల్య లెఖా కిము.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'బంద్ కిము',
  moved: (position: { readonly x: number; readonly y: number }): string => `నుఆ స్థాన్: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `నుఆ ఆకార్: ${size.width} × ${size.height}`,
  resize: 'ఆకార్ బదల్ కిము',
  resizeEdge: (edge: string): string => `ఆకార్ బదల్ కిము (${EDGES[edge] ?? edge})`,
});
