// Greek (polytonic) text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Neuter forms: they agree with "χρῶμα" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'κόκκινο'],
  [45, 'πορτοκαλί'],
  [70, 'κίτρινο'],
  [100, 'κιτρινοπράσινο'],
  [155, 'πράσινο'],
  [190, 'κυανό'],
  [250, 'μπλέ'],
  [285, 'μώβ'],
  [330, 'ματζέντα'],
  [345, 'ρόζ'],
  [361, 'κόκκινο'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'κόκκινο';

// The words before the last one have a grave accent, the last one an acute.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'διαφανές';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'πολὺ σκοῦρο ' : l < 38 ? 'σκοῦρο ' : l > 85 ? 'πολὺ ἀνοιχτὸ ' : l > 65 ? 'ἀνοιχτὸ ' : '';
  let name: string;
  if (l < 6) name = 'μαῦρο';
  else if (l > 97) name = 'λευκό';
  else if (s < 10) name = `${lightness}γκρί`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'πορτοκαλί' || hue === 'κόκκινο') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'γκριζωπὸ ' : s > 85 ? 'ζωηρὸ ' : ''}${brown ? 'καφέ' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ἀδιαφάνεια ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ἀπαλοιφή',
  showPassword: 'Ἐμφάνιση κωδικοῦ πρόσβασης',
  search: 'Ἀναζήτηση',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ἀπαλοιφή',
  incomplete: 'Συμπληρῶστε ὁλόκληρη τὴν τιμή.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Αὔξηση',
  decrement: 'Μείωση',
  clear: 'Ἀπαλοιφή',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Συμπληρῶστε ὅλους τοὺς χαρακτῆρες ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Ἀστέρια: {0} ἀπὸ {1}',
  clear: 'Ἀπαλοιφὴ βαθμολογίας',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ἐλάχιστο',
  end: 'Μέγιστο',
  thumb: 'Τιμή {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Ἐπιλέξτε ἢ ἀποθέστε ἀρχεῖα',
  uploadAll: 'Μεταφόρτωση',
  clearAll: 'Ἀπαλοιφή',
  removeFile: 'Κατάργηση: {0}',
  cancelFile: 'Ἀκύρωση: {0}',
  retryFile: 'Δοκιμὴ ξανά: {0}',
  filesAdded: 'Ἀρχεῖα ποὺ προστέθηκαν: {0}',
  preparing: 'Σὲ ἐπεξεργασία',
  queued: 'Σὲ ἀναμονή',
  uploading: 'Μεταφόρτωση σὲ ἐξέλιξη',
  uploaded: 'Μεταφορτώθηκε',
  error: 'Ἡ μεταφόρτωση ἀπέτυχε',
  canceled: 'Ἀκυρώθηκε',
  type: 'Δὲν ἐπιτρέπεται αὐτὸς ὁ τύπος ἀρχείου',
  tooSmall: 'Μικρότερο ἀπὸ {0}',
  tooLarge: 'Μεγαλύτερο ἀπὸ {0}',
  tooMany: 'Ὑπέρβαση τοῦ ὁρίου ἀρχείων ({0})',
  upload: 'Ἡ μεταφόρτωση ἀπέτυχε',
  remove: 'Ἡ κατάργηση ἀπέτυχε',
  previewFile: 'Προεπισκόπηση: {0}',
  downloadFile: 'Λήψη: {0}',
  rejected: 'Τὸ ἀρχεῖο ἀπορρίφθηκε',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ὑπογραφή, κενή',
  signed: 'Ὑπογραφή, συμπληρωμένη',
  typeMode: 'Πληκτρολογῆστε τὸ ὄνομά σας',
  typeLabel: 'Ὄνομα',
  clear: 'Ἀπαλοιφή',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Χρῶμα',
  dialog: 'Ἐπιλογέας χρώματος',
  area: 'Κορεσμὸς καὶ φωτεινότητα',
  colors: 'Χρώματα',
  recentColors: 'Πρόσφατα χρώματα',
  noColor: 'Χωρὶς χρῶμα',
  apply: 'Ἐφαρμογή',
  cancel: 'Ἀκύρωση',
  current: 'Τρέχον',
  previous: 'Προηγούμενο',
  clear: 'Ἀπαλοιφή',
  hex: 'Hex',
  switchToSwatches: 'Ἐμφάνιση δειγμάτων χρώματος',
  switchToArea: 'Ἐμφάνιση περιοχῆς χρωμάτων',
  saturation: 'Κορεσμός',
  brightness: 'Φωτεινότητα',
  hue: 'Ἀπόχρωση',
  alpha: 'Ἄλφα',
  format: 'Μορφὴ χρώματος',
  solid: 'Συμπαγές',
  gradient: 'Διαβάθμιση',
  stop: 'Σημεῖο χρώματος {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Χρῶμα',
  saturation: 'Κορεσμός',
  brightness: 'Φωτεινότητα',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ἀπόχρωση',
  alpha: 'Ἄλφα',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ἀπαλοιφή',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Χωρὶς χρῶμα',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Χρώματα',
  noColor: 'Χωρὶς χρῶμα',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ὁμιλία σὲ κείμενο',
  start: 'Ἔναρξη ἀκρόασης',
  stop: 'Διακοπὴ ἀκρόασης',
  unsupported: 'Αὐτὸ τὸ πρόγραμμα περιήγησης δὲν ὑποστηρίζει τὴν ἀναγνώριση ὁμιλίας',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ὑποβολή',
});
