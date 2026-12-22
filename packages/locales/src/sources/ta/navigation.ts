// Tamil text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'பக்க வழிசெலுத்தல்',
  firstPage: 'முதல் பக்கம்',
  previousPage: 'முந்தைய பக்கம்',
  nextPage: 'அடுத்த பக்கம்',
  lastPage: 'கடைசிப் பக்கம்',
  previousPages: 'முந்தைய பக்கங்கள்',
  nextPages: 'அடுத்த பக்கங்கள்',
  pageButton: 'பக்கம் {page}',
  pageLabel: '',
  pagerInfo: 'பக்கம் {page} / {pageCount}',
  pagerInfoUnknown: 'பக்கம் {page}',
  pagerItems: { one: '({count} உருப்படி)', other: '({count} உருப்படிகள்)' },
  pageSize: 'ஒரு பக்கத்திற்கான உருப்படிகள்',
  allItems: 'அனைத்தும்',
  goToPage: 'பக்கத்திற்குச் செல்',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'வழித்தடம்',
  ellipsis: 'வழித்தடத்தின் மறைக்கப்பட்ட பகுதிகளைக் காட்டு',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'சுழல் காட்சி',
  slide: 'ஸ்லைடு',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'முந்தைய ஸ்லைடு',
  next: 'அடுத்த ஸ்லைடு',
  play: 'தானியங்கு ஸ்லைடு காட்சியைத் தொடங்கு',
  pause: 'தானியங்கு ஸ்லைடு காட்சியை நிறுத்து',
  indicators: 'காட்ட வேண்டிய ஸ்லைடைத் தேர்ந்தெடு',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ஸ்லைடு ${index}: ${label}` : `ஸ்லைடு ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'பக்கப்பட்டி',
  toggle: 'பக்கப்பட்டியைக் காட்டு அல்லது மறை',
  collapse: 'பக்கப்பட்டியைச் சுருக்கு',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'விருப்பத்தேர்வு',
  invalid: 'பிழை',
  completed: 'முடிந்தது',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'தாவல்களைப் பின்னோக்கி நகர்த்து',
  scrollForward: 'தாவல்களை முன்னோக்கி நகர்த்து',
  moreTabs: 'மேலும் தாவல்கள்',
  close: 'மூடு',
  addTab: 'தாவலைச் சேர்',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'மேலும்',
  scrollBack: 'பின்னோக்கி நகர்த்து',
  scrollForward: 'முன்னோக்கி நகர்த்து',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ஏற்றப்படுகிறது…',
  loadError: 'ஏற்ற முடியவில்லை',
  retry: 'மீண்டும் முயல்',
  rename: 'பெயரை மாற்று: {label}',
  moved: { one: '{label} நகர்த்தப்பட்டது', other: '{count} உருப்படிகள் நகர்த்தப்பட்டன' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'முதன்மைப் பட்டி',
});
