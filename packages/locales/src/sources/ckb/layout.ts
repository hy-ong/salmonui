// Central Kurdish (Sorani) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'گۆڕینی قەبارە',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'پانێڵ',
  instructions: 'Enter یان Space دابگرە بۆ ھەڵگرتنی پانێڵەکە. کلیلە تیرەکان دەیجوڵێنن، Shift لەگەڵ کلیلە تیرەکان قەبارەی دەگۆڕێت، Enter یان Space دایدەنێت، Escape ھەڵیدەوەشێنێتەوە.',
  grabbed: '{label} ھەڵگیرا لە ڕیزی {row}، ستوونی {column}.',
  moved: '{label} گوازرایەوە بۆ ڕیزی {row}، ستوونی {column}.',
  resized: 'قەبارەی {label} گۆڕدرا بۆ {width} × {height}.',
  dropped: '{label} دانرا لە ڕیزی {row}، ستوونی {column}.',
  cancelled: '{label} گەڕایەوە بۆ ڕیزی {row}، ستوونی {column}.',
});
