// Greek (monotonic) text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Neuter forms: they agree with "χρώμα" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'κόκκινο'],
  [45, 'πορτοκαλί'],
  [70, 'κίτρινο'],
  [100, 'κιτρινοπράσινο'],
  [155, 'πράσινο'],
  [190, 'κυανό'],
  [250, 'μπλε'],
  [285, 'μωβ'],
  [330, 'ματζέντα'],
  [345, 'ροζ'],
  [361, 'κόκκινο'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'κόκκινο';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'διαφανές';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'πολύ σκούρο ' : l < 38 ? 'σκούρο ' : l > 85 ? 'πολύ ανοιχτό ' : l > 65 ? 'ανοιχτό ' : '';
  let name: string;
  if (l < 6) name = 'μαύρο';
  else if (l > 97) name = 'λευκό';
  else if (s < 10) name = `${lightness}γκρι`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'πορτοκαλί' || hue === 'κόκκινο') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'γκριζωπό ' : s > 85 ? 'ζωηρό ' : ''}${brown ? 'καφέ' : hue}`;
  }
  return color.alpha < 1 ? `${name}, αδιαφάνεια ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Απαλοιφή',
  showPassword: 'Εμφάνιση κωδικού πρόσβασης',
  search: 'Αναζήτηση',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Απαλοιφή',
  incomplete: 'Συμπληρώστε ολόκληρη την τιμή.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Αύξηση',
  decrement: 'Μείωση',
  clear: 'Απαλοιφή',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Συμπληρώστε όλους τους χαρακτήρες ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Αστέρια: {0} από {1}',
  clear: 'Απαλοιφή βαθμολογίας',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ελάχιστο',
  end: 'Μέγιστο',
  thumb: 'Τιμή {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Επιλέξτε ή αποθέστε αρχεία',
  uploadAll: 'Μεταφόρτωση',
  clearAll: 'Απαλοιφή',
  removeFile: 'Κατάργηση: {0}',
  cancelFile: 'Ακύρωση: {0}',
  retryFile: 'Δοκιμή ξανά: {0}',
  filesAdded: 'Αρχεία που προστέθηκαν: {0}',
  preparing: 'Σε επεξεργασία',
  queued: 'Σε αναμονή',
  uploading: 'Μεταφόρτωση σε εξέλιξη',
  uploaded: 'Μεταφορτώθηκε',
  error: 'Η μεταφόρτωση απέτυχε',
  canceled: 'Ακυρώθηκε',
  type: 'Δεν επιτρέπεται αυτός ο τύπος αρχείου',
  tooSmall: 'Μικρότερο από {0}',
  tooLarge: 'Μεγαλύτερο από {0}',
  tooMany: 'Υπέρβαση του ορίου αρχείων ({0})',
  upload: 'Η μεταφόρτωση απέτυχε',
  remove: 'Η κατάργηση απέτυχε',
  previewFile: 'Προεπισκόπηση: {0}',
  downloadFile: 'Λήψη: {0}',
  rejected: 'Το αρχείο απορρίφθηκε',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Υπογραφή, κενή',
  signed: 'Υπογραφή, συμπληρωμένη',
  typeMode: 'Πληκτρολογήστε το όνομά σας',
  typeLabel: 'Όνομα',
  clear: 'Απαλοιφή',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Χρώμα',
  dialog: 'Επιλογέας χρώματος',
  area: 'Κορεσμός και φωτεινότητα',
  colors: 'Χρώματα',
  recentColors: 'Πρόσφατα χρώματα',
  noColor: 'Χωρίς χρώμα',
  apply: 'Εφαρμογή',
  cancel: 'Ακύρωση',
  current: 'Τρέχον',
  previous: 'Προηγούμενο',
  clear: 'Απαλοιφή',
  hex: 'Hex',
  switchToSwatches: 'Εμφάνιση δειγμάτων χρώματος',
  switchToArea: 'Εμφάνιση περιοχής χρωμάτων',
  saturation: 'Κορεσμός',
  brightness: 'Φωτεινότητα',
  hue: 'Απόχρωση',
  alpha: 'Άλφα',
  format: 'Μορφή χρώματος',
  solid: 'Συμπαγές',
  gradient: 'Διαβάθμιση',
  stop: 'Σημείο χρώματος {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Χρώμα',
  saturation: 'Κορεσμός',
  brightness: 'Φωτεινότητα',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Απόχρωση',
  alpha: 'Άλφα',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Απαλοιφή',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Χωρίς χρώμα',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Χρώματα',
  noColor: 'Χωρίς χρώμα',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Ομιλία σε κείμενο',
  start: 'Έναρξη ακρόασης',
  stop: 'Διακοπή ακρόασης',
  unsupported: 'Αυτό το πρόγραμμα περιήγησης δεν υποστηρίζει την αναγνώριση ομιλίας',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Υποβολή',
});
