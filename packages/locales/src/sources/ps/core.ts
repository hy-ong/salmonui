// Pashto text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'دا ډګر اړین دی.',
  validationMin: 'داسې ارزښت ولیکئ چې له {0} سره مساوي یا ترې لوی وي.',
  validationMax: 'داسې ارزښت ولیکئ چې له {0} سره مساوي یا ترې کوچنی وي.',
  validationRange: 'د {0} او {1} ترمنځ ارزښت ولیکئ.',
  validationMinLength: { one: 'لږ تر لږه {0} توری ولیکئ.', other: 'لږ تر لږه {0} توري ولیکئ.' },
  validationMaxLength: { one: 'ډېر تر ډېره {0} توری ولیکئ.', other: 'ډېر تر ډېره {0} توري ولیکئ.' },
  validationRangeLength: 'د تورو شمېر باید د {0} او {1} ترمنځ وي.',
  validationNumber: 'سم عدد ولیکئ.',
  validationDigits: 'یوازې رقمونه ولیکئ.',
  validationEmail: 'د برېښنالیک سمه پته ولیکئ.',
  validationUrl: 'سم URL ولیکئ.',
  validationDate: 'سمه نېټه ولیکئ.',
  validationDateIso: 'سمه نېټه (ISO) ولیکئ.',
  validationCreditcard: 'د کرېډیټ کارت سمه شمېره ولیکئ.',
  validationTel: 'د ټلیفون سمه شمېره ولیکئ.',
  validationPattern: 'سم ارزښت ولیکئ.',
  validationValidate: 'سم ارزښت ولیکئ.',
});

// Pashto is written from right to left: start is the right side, end the left one.
const EDGES: Readonly<Record<string, string>> = {
  top: 'پورتنۍ څنډه',
  bottom: 'لاندینۍ څنډه',
  start: 'ښۍ څنډه',
  end: 'کیڼه څنډه',
  topStart: 'پورتنی ښی کونج',
  topEnd: 'پورتنی کیڼ کونج',
  bottomStart: 'لاندینی ښی کونج',
  bottomEnd: 'لاندینی کیڼ کونج',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'بندول',
  moved: (position: { readonly x: number; readonly y: number }): string => `نوی ځای: ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `نوې کچه: ${size.width} × ${size.height}`,
  resize: 'کچه بدلول',
  resizeEdge: (edge: string): string => `کچه بدلول (${EDGES[edge] ?? edge})`,
});
