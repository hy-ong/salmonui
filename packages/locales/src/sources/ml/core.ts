// Malayalam text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'മുകളിൽ',
  bottom: 'താഴെ',
  start: 'ആരംഭത്തിൽ',
  end: 'അവസാനത്തിൽ',
  topStart: 'മുകളിൽ, ആരംഭത്തിൽ',
  topEnd: 'മുകളിൽ, അവസാനത്തിൽ',
  bottomStart: 'താഴെ, ആരംഭത്തിൽ',
  bottomEnd: 'താഴെ, അവസാനത്തിൽ',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ഈ ഫീൽഡ് നിർബന്ധമാണ്.',
  validationMin: '{0} അല്ലെങ്കിൽ അതിൽ കൂടുതലുള്ള മൂല്യം നൽകുക.',
  validationMax: '{0} അല്ലെങ്കിൽ അതിൽ കുറവുള്ള മൂല്യം നൽകുക.',
  validationRange: '{0} മുതൽ {1} വരെയുള്ള മൂല്യം നൽകുക.',
  validationMinLength: { one: 'കുറഞ്ഞത് {0} പ്രതീകം നൽകുക.', other: 'കുറഞ്ഞത് {0} പ്രതീകങ്ങൾ നൽകുക.' },
  validationMaxLength: { one: 'പരമാവധി {0} പ്രതീകം മാത്രം നൽകുക.', other: 'പരമാവധി {0} പ്രതീകങ്ങൾ മാത്രം നൽകുക.' },
  validationRangeLength: 'പ്രതീകങ്ങളുടെ എണ്ണം {0} മുതൽ {1} വരെയുള്ള മൂല്യം നൽകുക.',
  validationNumber: 'സാധുവായ സംഖ്യ നൽകുക.',
  validationDigits: 'അക്കങ്ങൾ മാത്രം നൽകുക.',
  validationEmail: 'സാധുവായ ഇമെയിൽ വിലാസം നൽകുക.',
  validationUrl: 'സാധുവായ URL നൽകുക.',
  validationDate: 'സാധുവായ തീയതി നൽകുക.',
  validationDateIso: 'സാധുവായ തീയതി നൽകുക (ISO).',
  validationCreditcard: 'സാധുവായ ക്രെഡിറ്റ് കാർഡ് നമ്പർ നൽകുക.',
  validationTel: 'സാധുവായ ഫോൺ നമ്പർ നൽകുക.',
  validationPattern: 'ശരിയായ മൂല്യം നൽകുക.',
  validationValidate: 'ശരിയായ മൂല്യം നൽകുക.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'അടയ്ക്കുക',
  moved: (position: { readonly x: number; readonly y: number }): string => `പുതിയ സ്ഥാനം: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `പുതിയ വലുപ്പം: ${size.width} × ${size.height}`,
  resize: 'വലുപ്പം മാറ്റുക',
  resizeEdge: (edge: string): string => `വലുപ്പം മാറ്റുക (${EDGES[edge] ?? edge})`,
});
