// Bengali text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'পৃষ্ঠা নেভিগেশন',
  firstPage: 'প্রথম পৃষ্ঠা',
  previousPage: 'আগের পৃষ্ঠা',
  nextPage: 'পরের পৃষ্ঠা',
  lastPage: 'শেষ পৃষ্ঠা',
  previousPages: 'আগের পৃষ্ঠাগুলো',
  nextPages: 'পরের পৃষ্ঠাগুলো',
  pageButton: 'পৃষ্ঠা {page}',
  pageLabel: '',
  pagerInfo: '{pageCount}টি পৃষ্ঠার মধ্যে {page} নম্বর',
  pagerInfoUnknown: 'পৃষ্ঠা {page}',
  pagerItems: '({count}টি আইটেম)',
  pageSize: 'প্রতি পৃষ্ঠায় আইটেম',
  allItems: 'সব',
  goToPage: 'পৃষ্ঠায় যান',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ব্রেডক্রাম্ব',
  ellipsis: 'লুকানো ব্রেডক্রাম্ব দেখান',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ক্যারোসেল',
  slide: 'স্লাইড',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total}টির মধ্যে ${index} নম্বর` : `${total}টির মধ্যে ${index} নম্বর`),
  previous: 'আগের স্লাইড',
  next: 'পরের স্লাইড',
  play: 'স্বয়ংক্রিয় স্লাইড শো চালু করুন',
  pause: 'স্বয়ংক্রিয় স্লাইড শো বন্ধ করুন',
  indicators: 'দেখানোর জন্য স্লাইড বেছে নিন',
  indicator: (index: number, _total: number, label?: string): string => (label ? `স্লাইড ${index}: ${label}` : `স্লাইড ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'সাইডবার',
  toggle: 'সাইডবার দেখান বা লুকান',
  collapse: 'সাইডবার সংকুচিত করুন',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ঐচ্ছিক',
  invalid: 'ত্রুটি',
  completed: 'সম্পন্ন',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ট্যাবগুলো পিছনের দিকে স্ক্রল করুন',
  scrollForward: 'ট্যাবগুলো সামনের দিকে স্ক্রল করুন',
  moreTabs: 'আরও ট্যাব',
  close: 'বন্ধ করুন',
  addTab: 'ট্যাব যোগ করুন',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'আরও',
  scrollBack: 'পিছনের দিকে স্ক্রল করুন',
  scrollForward: 'সামনের দিকে স্ক্রল করুন',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'লোড হচ্ছে…',
  loadError: 'লোড করা যায়নি',
  retry: 'আবার চেষ্টা করুন',
  rename: '{label}: নাম পরিবর্তন করুন',
  moved: { '=1': '{label} সরানো হয়েছে', one: '{count}টি আইটেম সরানো হয়েছে', other: '{count}টি আইটেম সরানো হয়েছে' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'প্রধান',
});
