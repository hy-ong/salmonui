// Chechen text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'цӀен'],
  [45, 'цӀен-можа'],
  [70, 'можа'],
  [100, 'можа-баьццара'],
  [155, 'баьццара'],
  [190, 'сийна-баьццара'],
  [250, 'сийна'],
  [285, 'шекъа'],
  [330, 'цӀен-шекъа'],
  [345, 'беснийн'],
  [361, 'цӀен'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'цӀен';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'чекх гуш';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'чӀогӀа бода ' : l < 38 ? 'бода ' : l > 85 ? 'чӀогӀа сирла ' : l > 65 ? 'сирла ' : '';
  let name: string;
  if (l < 6) name = 'Ӏаьржа';
  else if (l > 97) name = 'кӀайн';
  else if (s < 10) name = `${lightness}сира`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'цӀен-можа' || hue === 'цӀен') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'сирачу басахь ' : s > 85 ? 'къегина ' : ''}${brown ? 'боьмаша' : hue}`;
  }
  return color.alpha < 1 ? `${name}, чекх ца гар ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ЦӀанде',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ЦӀанде',
  incomplete: 'МаьӀна чекхдаккха.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Алсам дан',
  decrement: 'Лахдан',
  clear: 'ЦӀанде',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Массо а символ язде: {0}', other: 'Массо а символ язде: {0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Седарчий: {0} / {1}', other: 'Седарчий: {0} / {1}' },
  clear: 'Мах цӀанбе',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Минимум',
  end: 'Максимум',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Файлаш харжа я кхуза текхаде',
  uploadAll: 'ДӀаяхьийта',
  clearAll: 'ЦӀанде',
  removeFile: 'ДӀадаккха: {0}',
  cancelFile: 'Юхадаккха: {0}',
  retryFile: 'Юха а хьажа: {0}',
  filesAdded: { one: 'Файлаш тӀетоьхна: {0}', other: 'Файлаш тӀетоьхна: {0}' },
  queued: 'Кийча',
  uploading: 'ДӀайохьуьйтуш',
  uploaded: 'ДӀаяхьийтина',
  error: 'ДӀаяхьийта ца делира',
  canceled: 'Юхаяьккхина',
  type: 'Файлан и тайп магийна дац',
  tooSmall: 'Барам жима бу (лаххара а: {0})',
  tooLarge: 'Барам боккха бу (уггаре а дукха: {0})',
  tooMany: { one: 'Файлаш дукха ю (дозанехь: {0})', other: 'Файлаш дукха ю (дозанехь: {0})' },
  upload: 'ДӀаяхьийта ца делира',
  remove: 'ДӀаяккха ца делира',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Куьг, деса',
  signed: 'Куьг, яздина',
  typeMode: 'Хьайн цӀе язъе',
  typeLabel: 'ЦӀе',
  clear: 'ЦӀанде',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Бос',
  dialog: 'Бос харжар',
  area: 'Буьззина хилар а, серлалла а',
  colors: 'Басарш',
  recentColors: 'ТӀаьххьара басарш',
  noColor: 'Бос бац',
  apply: 'Лело',
  cancel: 'Юхадаккха',
  current: 'ХӀинцалера',
  previous: 'Хьалхалера',
  clear: 'ЦӀанде',
  hex: 'HEX',
  switchToSwatches: 'Басарийн палитра гайта',
  switchToArea: 'Басарийн аре гайта',
  saturation: 'Буьззина хилар',
  brightness: 'Серлалла',
  hue: 'Басаран тон',
  alpha: 'Чекх ца гар',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Бос',
  saturation: 'Буьззина хилар',
  brightness: 'Серлалла',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Басаран тон',
  alpha: 'Чекх ца гар',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ЦӀанде',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Бос бац',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Басарш',
  noColor: 'Бос бац',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Къамел текста дерзор',
  start: 'ЛадогӀа доладан',
  stop: 'ЛадогӀар сацо',
  unsupported: 'ХӀокху браузерехь къамел девзар дац',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ДӀадахьийта',
});
