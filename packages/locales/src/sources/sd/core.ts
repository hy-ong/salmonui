// Sindhi (Arabic script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'هي فيلڊ ضروري آهي.',
  validationMin: 'اهڙو قدر لکو جيڪو {0} جي برابر يا ان کان وڌيڪ هجي.',
  validationMax: 'اهڙو قدر لکو جيڪو {0} جي برابر يا ان کان گهٽ هجي.',
  validationRange: '{0} ۽ {1} جي وچ ۾ قدر لکو.',
  validationMinLength: 'گهٽ ۾ گهٽ {0} اکر لکو.',
  validationMaxLength: 'وڌ ۾ وڌ {0} اکر لکو.',
  validationRangeLength: 'اکرن جو تعداد {0} ۽ {1} جي وچ ۾ هجڻ گهرجي.',
  validationNumber: 'صحيح عدد لکو.',
  validationDigits: 'رڳو انگ لکو.',
  validationEmail: 'صحيح اي ميل پتو لکو.',
  validationUrl: 'صحيح URL لکو.',
  validationDate: 'صحيح تاريخ لکو.',
  validationDateIso: 'صحيح تاريخ (ISO) لکو.',
  validationCreditcard: 'ڪريڊٽ ڪارڊ جو صحيح نمبر لکو.',
  validationTel: 'صحيح فون نمبر لکو.',
  validationPattern: 'صحيح قدر لکو.',
  validationValidate: 'صحيح قدر لکو.',
});

// Sindhi is written from right to left: start is the right side, end the left one.
const EDGES: Readonly<Record<string, string>> = {
  top: 'مٿيون ڪنارو',
  bottom: 'هيٺيون ڪنارو',
  start: 'ساڄو ڪنارو',
  end: 'کاٻو ڪنارو',
  topStart: 'مٿين ساڄي ڪنڊ',
  topEnd: 'مٿين کاٻي ڪنڊ',
  bottomStart: 'هيٺين ساڄي ڪنڊ',
  bottomEnd: 'هيٺين کاٻي ڪنڊ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'بند ڪريو',
  moved: (position: { readonly x: number; readonly y: number }): string => `نئين جاءِ: ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `نئين سائيز: ${size.width} × ${size.height}`,
  resize: 'سائيز تبديل ڪريو',
  resizeEdge: (edge: string): string => `سائيز تبديل ڪريو (${EDGES[edge] ?? edge})`,
});
