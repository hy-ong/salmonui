// Sinhala text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'පිටු සංචාලනය',
  firstPage: 'පළමු පිටුව',
  previousPage: 'පෙර පිටුව',
  nextPage: 'ඊළඟ පිටුව',
  lastPage: 'අවසාන පිටුව',
  previousPages: 'පෙර පිටු',
  nextPages: 'ඊළඟ පිටු',
  pageButton: 'පිටුව {page}',
  pageLabel: '',
  pagerInfo: 'පිටුව {page}, මුළු පිටු {pageCount}',
  pagerInfoUnknown: 'පිටුව {page}',
  pagerItems: '(අයිතම {count})',
  pageSize: 'පිටුවකට අයිතම ගණන',
  allItems: 'සියල්ල',
  goToPage: 'පිටුවට යන්න',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'සංචාලන පෙත',
  ellipsis: 'සැඟවුණු සංචාලන පෙත පෙන්වන්න',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'රූප පෙළ',
  slide: 'කදාව',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}, මුළු ගණන ${total}` : `${index}, මුළු ගණන ${total}`),
  previous: 'පෙර කදාව',
  next: 'ඊළඟ කදාව',
  play: 'ස්වයංක්‍රීය කදා දර්ශනය අරඹන්න',
  pause: 'ස්වයංක්‍රීය කදා දර්ශනය නවත්වන්න',
  indicators: 'පෙන්විය යුතු කදාව තෝරන්න',
  indicator: (index: number, _total: number, label?: string): string => (label ? `කදාව ${index}: ${label}` : `කදාව ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'පැති තීරුව',
  toggle: 'පැති තීරුව පෙන්වන්න හෝ සඟවන්න',
  collapse: 'පැති තීරුව හකුළන්න',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'වෛකල්පිතයි',
  invalid: 'දෝෂය',
  completed: 'සම්පූර්ණයි',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ටැබ පසුපසට අනුචලනය කරන්න',
  scrollForward: 'ටැබ ඉදිරියට අනුචලනය කරන්න',
  moreTabs: 'තවත් ටැබ',
  close: 'වසන්න',
  addTab: 'ටැබයක් එක් කරන්න',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'තවත්',
  scrollBack: 'පසුපසට අනුචලනය කරන්න',
  scrollForward: 'ඉදිරියට අනුචලනය කරන්න',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'පූරණය වෙමින්…',
  loadError: 'පූරණය කිරීම අසාර්ථක විය',
  retry: 'නැවත උත්සාහ කරන්න',
  rename: 'නම වෙනස් කරන්න: {label}',
  moved: { '=1': 'ගෙන යන ලදී: {label}', one: 'ගෙන ගිය අයිතම: {count}', other: 'ගෙන ගිය අයිතම: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ප්‍රධාන',
});
