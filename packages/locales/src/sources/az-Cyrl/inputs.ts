// Azerbaijani (Cyrillic script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'гырмызы'],
  [45, 'нарынҹы'],
  [70, 'сары'],
  [100, 'сары-јашыл'],
  [155, 'јашыл'],
  [190, 'фирузәји'],
  [250, 'мави'],
  [285, 'бәнөвшәји'],
  [330, 'фуксија'],
  [345, 'чәһрајы'],
  [361, 'гырмызы'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'гырмызы';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'шәффаф';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'чох түнд ' : l < 38 ? 'түнд ' : l > 85 ? 'чох ачыг ' : l > 65 ? 'ачыг ' : '';
  let name: string;
  if (l < 6) name = 'гара';
  else if (l > 97) name = 'ағ';
  else if (s < 10) name = `${lightness}боз`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'нарынҹы' || hue === 'гырмызы') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'bozumtul ' : s > 85 ? 'parlaq ' : ''}${brown ? 'qəhvəyi' : hue}`;
  }
  return color.alpha < 1 ? `${name}, гејри-шәффафлыг ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тәмизлә',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тәмизлә',
  incomplete: 'Дәјәри там дахил един.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Артыр',
  decrement: 'Азалт',
  clear: 'Тәмизлә',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Бүтүн символлары дахил един (ҹәми {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1} улдуздан {0} улдуз',
  clear: 'Гијмәти сил',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Фајл сечин вә ја бура сүрүкләјин',
  uploadAll: 'Јүклә',
  clearAll: 'Тәмизлә',
  removeFile: 'Сил: {0}',
  cancelFile: 'Ләғв ет: {0}',
  retryFile: 'Јенидән ҹәһд ет: {0}',
  filesAdded: '{0} фајл әлавә едилди',
  queued: 'Һазырдыр',
  uploading: 'Јүкләнир',
  uploaded: 'Јүкләнди',
  error: 'Јүкләмәк мүмкүн олмады',
  canceled: 'Ләғв едилди',
  type: 'Бу фајл нөвүнә иҹазә верилмир',
  tooSmall: 'Фајл чох кичикдир (минимум {0})',
  tooLarge: 'Фајл чох бөјүкдүр (максимум {0})',
  tooMany: 'Фајл сајы чохдур (максимум {0})',
  upload: 'Јүкләмәк мүмкүн олмады',
  remove: 'Силмәк мүмкүн олмады',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Имза, бош',
  signed: 'Имза, имзаланыб',
  typeMode: 'Адынызы јазын',
  typeLabel: 'Ад',
  clear: 'Тәмизлә',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Рәнҝ',
  dialog: 'Рәнҝ сечиҹи',
  area: 'Дојғунлуг вә парлаглыг',
  colors: 'Рәнҝләр',
  recentColors: 'Сон истифадә олунан рәнҝләр',
  noColor: 'Рәнҝсиз',
  apply: 'Тәтбиг ет',
  cancel: 'Ләғв ет',
  current: 'Ҹари',
  previous: 'Әввәлки',
  clear: 'Тәмизлә',
  hex: 'Hex',
  switchToSwatches: 'Рәнҝ нүмунәләрини ҝөстәр',
  switchToArea: 'Рәнҝ саһәсини ҝөстәр',
  saturation: 'Дојғунлуг',
  brightness: 'Парлаглыг',
  hue: 'Рәнҝ тону',
  alpha: 'Алфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Рәнҝ',
  saturation: 'Дојғунлуг',
  brightness: 'Парлаглыг',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Рәнҝ тону',
  alpha: 'Алфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Тәмизлә',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Рәнҝсиз',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Рәнҝләр',
  noColor: 'Рәнҝсиз',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Нитги мәтнә чевирмә',
  start: 'Динләмәјә башла',
  stop: 'Динләмәни дајандыр',
  unsupported: 'Бу браузер нитгин танынмасыны дәстәкләмир',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ҝөндәр',
});
