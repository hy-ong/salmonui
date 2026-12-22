// Assamese text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'পৃষ্ঠা নেভিগেশ্বন',
  firstPage: 'প্ৰথম পৃষ্ঠা',
  previousPage: 'পূৰ্বৱৰ্তী পৃষ্ঠা',
  nextPage: 'পৰৱৰ্তী পৃষ্ঠা',
  lastPage: 'শেষ পৃষ্ঠা',
  previousPages: 'পূৰ্বৱৰ্তী পৃষ্ঠাসমূহ',
  nextPages: 'পৰৱৰ্তী পৃষ্ঠাসমূহ',
  pageButton: 'পৃষ্ঠা {page}',
  pageLabel: '',
  pagerInfo: 'পৃষ্ঠা {page}/{pageCount}',
  pagerInfoUnknown: 'পৃষ্ঠা {page}',
  pagerItems: '({count}টা বস্তু)',
  pageSize: 'প্ৰতি পৃষ্ঠাত বস্তু',
  allItems: 'সকলো',
  goToPage: 'পৃষ্ঠালৈ যাওক',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'নেভিগেশ্বনৰ পথ',
  ellipsis: 'পথৰ লুকাই থকা অংশসমূহ দেখুৱাওক',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'কেৰাউজেল',
  slide: 'শ্লাইড',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}/${total}` : `${index}/${total}`),
  previous: 'পূৰ্বৱৰ্তী শ্লাইড',
  next: 'পৰৱৰ্তী শ্লাইড',
  play: 'স্বয়ংক্ৰিয় শ্লাইড শ্ব’ আৰম্ভ কৰক',
  pause: 'স্বয়ংক্ৰিয় শ্লাইড শ্ব’ বন্ধ কৰক',
  indicators: 'দেখুৱাবলগীয়া শ্লাইড বাছনি কৰক',
  indicator: (index: number, _total: number, label?: string): string => (label ? `শ্লাইড ${index}: ${label}` : `শ্লাইড ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'কাষবাৰ',
  toggle: 'কাষবাৰ দেখুৱাওক বা লুকুৱাওক',
  collapse: 'কাষবাৰ সংকোচন কৰক',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ঐচ্ছিক',
  invalid: 'আসোঁৱাহ',
  completed: 'সম্পূৰ্ণ হ’ল',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'টেবসমূহ পিছলৈ স্ক্ৰ’ল কৰক',
  scrollForward: 'টেবসমূহ আগলৈ স্ক্ৰ’ল কৰক',
  moreTabs: 'অধিক টেব',
  close: 'বন্ধ কৰক',
  addTab: 'টেব যোগ কৰক',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'অধিক',
  scrollBack: 'পিছলৈ স্ক্ৰ’ল কৰক',
  scrollForward: 'আগলৈ স্ক্ৰ’ল কৰক',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ল’ড হৈ আছে…',
  loadError: 'ল’ড কৰিব পৰা নগ’ল',
  retry: 'পুনৰ চেষ্টা কৰক',
  rename: 'নাম সলনি কৰক: {label}',
  moved: { '=1': 'স্থানান্তৰ কৰা হ’ল: {label}', one: '{count}টা বস্তু স্থানান্তৰ কৰা হ’ল', other: '{count}টা বস্তু স্থানান্তৰ কৰা হ’ল' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'মুখ্য',
});
