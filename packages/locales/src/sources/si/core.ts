// Sinhala text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'ඉහළ',
  bottom: 'පහළ',
  start: 'ආරම්භය',
  end: 'අවසානය',
  topStart: 'ඉහළ, ආරම්භය',
  topEnd: 'ඉහළ, අවසානය',
  bottomStart: 'පහළ, ආරම්භය',
  bottomEnd: 'පහළ, අවසානය',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'මෙම ක්ෂේත්‍රය අවශ්‍ය වේ.',
  validationMin: '{0} හෝ ඊට වැඩි අගයක් ඇතුළු කරන්න.',
  validationMax: '{0} හෝ ඊට අඩු අගයක් ඇතුළු කරන්න.',
  validationRange: '{0} සිට {1} දක්වා අගයක් ඇතුළු කරන්න.',
  validationMinLength: 'අවම වශයෙන් අනුලකුණු {0} ඇතුළු කරන්න.',
  validationMaxLength: 'උපරිම වශයෙන් අනුලකුණු {0} ඇතුළු කරන්න.',
  validationRangeLength: 'අනුලකුණු {0} සිට {1} දක්වා දිග අගයක් ඇතුළු කරන්න.',
  validationNumber: 'වලංගු සංඛ්‍යාවක් ඇතුළු කරන්න.',
  validationDigits: 'ඉලක්කම් පමණක් ඇතුළු කරන්න.',
  validationEmail: 'වලංගු ඊමේල් ලිපිනයක් ඇතුළු කරන්න.',
  validationUrl: 'වලංගු URL එකක් ඇතුළු කරන්න.',
  validationDate: 'වලංගු දිනයක් ඇතුළු කරන්න.',
  validationDateIso: 'වලංගු දිනයක් ඇතුළු කරන්න (ISO).',
  validationCreditcard: 'වලංගු ණයපත් අංකයක් ඇතුළු කරන්න.',
  validationTel: 'වලංගු දුරකථන අංකයක් ඇතුළු කරන්න.',
  validationPattern: 'නිවැරදි අගයක් ඇතුළු කරන්න.',
  validationValidate: 'නිවැරදි අගයක් ඇතුළු කරන්න.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'වසන්න',
  moved: (position: { readonly x: number; readonly y: number }): string => `නව ස්ථානය: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `නව ප්‍රමාණය: ${size.width} × ${size.height}`,
  resize: 'ප්‍රමාණය වෙනස් කරන්න',
  resizeEdge: (edge: string): string => `ප්‍රමාණය වෙනස් කරන්න (${EDGES[edge] ?? edge})`,
});
