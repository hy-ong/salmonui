// Standard Tibetan text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ས་སྟོང་འདི་ངེས་པར་དུ་འབྲི་དགོས།',
  validationMin: '{0} དང་མཉམ་པའམ་དེ་ལས་ཆེ་བའི་ཐང་ཚད་ཅིག་འཇུག་རོགས།',
  validationMax: '{0} དང་མཉམ་པའམ་དེ་ལས་ཆུང་བའི་ཐང་ཚད་ཅིག་འཇུག་རོགས།',
  validationRange: '{0} ནས་ {1} བར་གྱི་ཐང་ཚད་ཅིག་འཇུག་རོགས།',
  validationMinLength: { other: 'ཉུང་མཐར་ཡིག་འབྲུ་{0} འཇུག་རོགས།' },
  validationMaxLength: { other: 'ཡིག་འབྲུ་{0} ལས་མི་མང་བ་འཇུག་རོགས།' },
  validationRangeLength: { other: 'རིང་ཚད་ཡིག་འབྲུ་{0} ནས་ {1} བར་གྱི་ཐང་ཚད་ཅིག་འཇུག་རོགས།' },
  validationNumber: 'ནུས་ལྡན་གྱི་གྲངས་ཀ་ཞིག་འཇུག་རོགས།',
  validationDigits: 'ཨང་ཀི་ཁོ་ན་འཇུག་རོགས།',
  validationEmail: 'ནུས་ལྡན་གྱི་གློག་འཕྲིན་ཁ་བྱང་ཞིག་འཇུག་རོགས།',
  validationUrl: 'ནུས་ལྡན་གྱི་དྲ་ཚིགས་ཁ་བྱང་ཞིག་འཇུག་རོགས།',
  validationDate: 'ནུས་ལྡན་གྱི་ཚེས་གྲངས་ཤིག་འཇུག་རོགས།',
  validationDateIso: 'ISO རྣམ་གཞག་ལྟར་ནུས་ལྡན་གྱི་ཚེས་གྲངས་ཤིག་འཇུག་རོགས།',
  validationCreditcard: 'ནུས་ལྡན་གྱི་ཡིད་རྟོན་ཁཱ་ཌའི་ཨང་གྲངས་ཤིག་འཇུག་རོགས།',
  validationTel: 'ནུས་ལྡན་གྱི་ཁ་པར་ཨང་གྲངས་ཤིག་འཇུག་རོགས།',
  validationPattern: 'ཡང་དག་པའི་ཐང་ཚད་ཅིག་འཇུག་རོགས།',
  validationValidate: 'ཡང་དག་པའི་ཐང་ཚད་ཅིག་འཇུག་རོགས།',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'སྟེང་མཐའ',
  bottom: 'འོག་མཐའ',
  start: 'གཡོན་མཐའ',
  end: 'གཡས་མཐའ',
  topStart: 'གཡོན་སྟེང་གྲྭ',
  topEnd: 'གཡས་སྟེང་གྲྭ',
  bottomStart: 'གཡོན་འོག་གྲྭ',
  bottomEnd: 'གཡས་འོག་གྲྭ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ཁ་རྒྱག',
  moved: (position: { readonly x: number; readonly y: number }): string => `གནས་སར་སྤོས་ཟིན: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ཆེ་ཆུང་བསྒྱུར་ཟིན: ${size.width} × ${size.height}`,
  resize: 'ཆེ་ཆུང་བསྒྱུར',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `ཆེ་ཆུང་བསྒྱུར (${EDGES[edge] ?? edge})`,
});
