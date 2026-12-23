// Romanian text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'roșu'],
  [45, 'portocaliu'],
  [70, 'galben'],
  [100, 'verde-gălbui'],
  [155, 'verde'],
  [190, 'cyan'],
  [250, 'albastru'],
  [285, 'violet'],
  [330, 'magenta'],
  [345, 'roz'],
  [361, 'roșu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'roșu';

/** The color names are singular and not feminine, and so are the adjectives after them. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' foarte închis' : l < 38 ? ' închis' : l > 85 ? ' foarte deschis' : l > 65 ? ' deschis' : '';
  let name: string;
  if (l < 6) name = 'negru';
  else if (l > 97) name = 'alb';
  else if (s < 10) name = `gri${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'portocaliu' || hue === 'roșu') && l < 38 && s < 85;
    name = `${brown ? 'maro' : hue}${s < 35 ? ' cenușiu' : s > 85 ? ' intens' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacitate: ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Golește',
  showPassword: 'Afișează parola',
  search: 'Caută',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Golește',
  incomplete: 'Completați întreaga valoare.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Mărește',
  decrement: 'Micșorează',
  clear: 'Golește',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: {
    one: 'Introduceți caracterul lipsă',
    few: 'Introduceți toate cele {0} caractere',
    other: 'Introduceți toate cele {0} de caractere',
  },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Stele: {0} din {1}',
  clear: 'Șterge evaluarea',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minim',
  end: 'Maxim',
  thumb: 'Valoarea {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Răsfoiți sau plasați fișiere aici',
  uploadAll: 'Încarcă',
  clearAll: 'Golește',
  removeFile: 'Elimină {0}',
  cancelFile: 'Anulează {0}',
  retryFile: 'Reîncearcă {0}',
  filesAdded: { one: '{0} fișier adăugat', few: '{0} fișiere adăugate', other: '{0} de fișiere adăugate' },
  preparing: 'Se procesează',
  queued: 'În așteptare',
  uploading: 'Se încarcă',
  uploaded: 'Încărcat',
  error: 'Încărcarea nu a reușit',
  canceled: 'Anulat',
  type: 'Tip de fișier nepermis',
  tooSmall: 'Mai mic decât {0}',
  tooLarge: 'Mai mare decât {0}',
  tooMany: { one: 'Mai mult de {0} fișier', few: 'Mai mult de {0} fișiere', other: 'Mai mult de {0} de fișiere' },
  upload: 'Încărcarea nu a reușit',
  remove: 'Eliminarea nu a reușit',
  previewFile: 'Previzualizează {0}',
  downloadFile: 'Descarcă {0}',
  rejected: 'Fișier respins',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Semnătură, necompletată',
  signed: 'Semnătură, completată',
  typeMode: 'Tastați-vă numele',
  typeLabel: 'Nume',
  clear: 'Golește',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Culoare',
  dialog: 'Selector de culori',
  area: 'Saturație și luminozitate',
  colors: 'Culori',
  recentColors: 'Culori recente',
  noColor: 'Fără culoare',
  apply: 'Aplică',
  cancel: 'Anulează',
  current: 'Curentă',
  previous: 'Anterioară',
  clear: 'Golește',
  hex: 'Hex',
  switchToSwatches: 'Afișează mostrele',
  switchToArea: 'Afișează zona de culori',
  saturation: 'Saturație',
  brightness: 'Luminozitate',
  hue: 'Nuanță',
  alpha: 'Opacitate',
  format: 'Format de culoare',
  solid: 'Uniformă',
  gradient: 'Gradient',
  stop: 'Punct de culoare {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Culoare',
  saturation: 'Saturație',
  brightness: 'Luminozitate',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nuanță',
  alpha: 'Opacitate',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Golește',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Fără culoare',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Culori',
  noColor: 'Fără culoare',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Conversia vorbirii în text',
  start: 'Începe ascultarea',
  stop: 'Oprește ascultarea',
  unsupported: 'Acest browser nu acceptă recunoașterea vorbirii',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Trimite',
});
