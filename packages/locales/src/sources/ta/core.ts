// Tamil text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'இந்தப் புலம் கட்டாயமானது.',
  validationMin: '{0} அல்லது அதைவிட அதிகமான மதிப்பை உள்ளிடவும்.',
  validationMax: '{0} அல்லது அதைவிடக் குறைவான மதிப்பை உள்ளிடவும்.',
  validationRange: '{0} முதல் {1} வரை உள்ள மதிப்பை உள்ளிடவும்.',
  validationMinLength: { one: 'குறைந்தது {0} எழுத்துக்குறியை உள்ளிடவும்.', other: 'குறைந்தது {0} எழுத்துக்குறிகளை உள்ளிடவும்.' },
  validationMaxLength: { one: 'அதிகபட்சம் {0} எழுத்துக்குறியை உள்ளிடவும்.', other: 'அதிகபட்சம் {0} எழுத்துக்குறிகளை உள்ளிடவும்.' },
  validationRangeLength: 'மதிப்பின் நீளம் {0} முதல் {1} வரையிலான எழுத்துக்குறிகளாக இருக்க வேண்டும்.',
  validationNumber: 'சரியான எண்ணை உள்ளிடவும்.',
  validationDigits: 'இலக்கங்களை மட்டும் உள்ளிடவும்.',
  validationEmail: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
  validationUrl: 'சரியான URL முகவரியை உள்ளிடவும்.',
  validationDate: 'சரியான தேதியை உள்ளிடவும்.',
  validationDateIso: 'சரியான தேதியை உள்ளிடவும் (ISO).',
  validationCreditcard: 'சரியான கிரெடிட் கார்டு எண்ணை உள்ளிடவும்.',
  validationTel: 'சரியான தொலைபேசி எண்ணை உள்ளிடவும்.',
  validationPattern: 'சரியான மதிப்பை உள்ளிடவும்.',
  validationValidate: 'சரியான மதிப்பை உள்ளிடவும்.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'மேல்',
  bottom: 'கீழ்',
  start: 'தொடக்கம்',
  end: 'முடிவு',
  topStart: 'மேல், தொடக்கம்',
  topEnd: 'மேல், முடிவு',
  bottomStart: 'கீழ், தொடக்கம்',
  bottomEnd: 'கீழ், முடிவு',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'மூடு',
  moved: (position: { readonly x: number; readonly y: number }): string => `புதிய இடம்: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `புதிய அளவு: ${size.width} × ${size.height}`,
  resize: 'அளவை மாற்று',
  resizeEdge: (edge: string): string => `அளவை மாற்று (${EDGES[edge] ?? edge})`,
});
