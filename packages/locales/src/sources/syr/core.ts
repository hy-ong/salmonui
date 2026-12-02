// Classical Syriac text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The script runs right to left, so the start edge is the right one.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ܣܛܪܐ ܥܠܝܐ',
  bottom: 'ܣܛܪܐ ܬܚܬܝܐ',
  start: 'ܣܛܪܐ ܝܡܝܢܝܐ',
  end: 'ܣܛܪܐ ܣܡܠܝܐ',
  topStart: 'ܩܪܢܐ ܥܠܝܬܐ ܝܡܝܢܝܬܐ',
  topEnd: 'ܩܪܢܐ ܥܠܝܬܐ ܣܡܠܝܬܐ',
  bottomStart: 'ܩܪܢܐ ܬܚܬܝܬܐ ܝܡܝܢܝܬܐ',
  bottomEnd: 'ܩܪܢܐ ܬܚܬܝܬܐ ܣܡܠܝܬܐ',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ܚܩܠܐ ܗܢܐ ܣܢܝܩ.',
  validationMin: 'ܟܬܘܒ ܛܝܡܐ ܕܠܐ ܒܨܝܪ ܡܢ {0}.',
  validationMax: 'ܟܬܘܒ ܛܝܡܐ ܕܠܐ ܝܬܝܪ ܡܢ {0}.',
  validationRange: 'ܟܬܘܒ ܛܝܡܐ ܡܢ {0} ܥܕܡܐ ܠ{1}.',
  validationMinLength: { one: 'ܟܬܘܒ ܠܐ ܒܨܝܪ ܡܢ {0} ܐܬܘܬܐ.', other: 'ܟܬܘܒ ܠܐ ܒܨܝܪ ܡܢ {0} ܐܬܘ̈ܬܐ.' },
  validationMaxLength: { one: 'ܟܬܘܒ ܠܐ ܝܬܝܪ ܡܢ {0} ܐܬܘܬܐ.', other: 'ܟܬܘܒ ܠܐ ܝܬܝܪ ܡܢ {0} ܐܬܘ̈ܬܐ.' },
  validationRangeLength: { one: 'ܟܬܘܒ ܛܝܡܐ ܕܐܘܪܟܗ ܡܢ {0} ܥܕܡܐ ܠ{1} ܐܬܘܬܐ.', other: 'ܟܬܘܒ ܛܝܡܐ ܕܐܘܪܟܗ ܡܢ {0} ܥܕܡܐ ܠ{1} ܐܬܘ̈ܬܐ.' },
  validationNumber: 'ܟܬܘܒ ܡܢܝܢܐ ܬܪܝܨܐ.',
  validationDigits: 'ܟܬܘܒ ܡܢܝ̈ܢܐ ܒܠܚܘܕ.',
  validationEmail: 'ܟܬܘܒ ܢܝܫܐ ܬܪܝܨܐ ܕܐܓܪܬܐ ܐܠܩܛܪܘܢܝܬܐ.',
  validationUrl: 'ܟܬܘܒ ܐܬܪܐ ܬܪܝܨܐ (URL).',
  validationDate: 'ܟܬܘܒ ܝܘܡܐ ܬܪܝܨܐ.',
  validationDateIso: 'ܟܬܘܒ ܝܘܡܐ ܬܪܝܨܐ (ISO).',
  validationCreditcard: 'ܟܬܘܒ ܡܢܝܢܐ ܬܪܝܨܐ ܕܟܪܛܝܣܐ ܕܐܙܦܬܐ.',
  validationTel: 'ܟܬܘܒ ܡܢܝܢܐ ܬܪܝܨܐ ܕܛܠܦܘܢ.',
  validationPattern: 'ܟܬܘܒ ܛܝܡܐ ܬܪܝܨܐ.',
  validationValidate: 'ܟܬܘܒ ܛܝܡܐ ܬܪܝܨܐ.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ܐܚܘܕ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ܐܫܬܢܝ: ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ܡܫܘܚܬܐ: ${size.width} × ${size.height}`,
  resize: 'ܫܚܠܦ ܡܫܘܚܬܐ',
  resizeEdge: (edge: string): string => `ܫܚܠܦ ܡܫܘܚܬܐ (${EDGES[edge] ?? edge})`,
});
