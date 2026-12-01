// Armenian (Eastern) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
// Nouns stay singular after a number.
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Արդյունքներ չեն գտնվել',
  noData: 'Տարբերակներ չկան',
  loading: 'Բեռնվում է…',
  loadError: 'Հարցումը ձախողվեց',
  retry: 'Նորից փորձել',
  selectAll: 'Ընտրել բոլորը',
  deselectAll: 'Չեղարկել բոլորի ընտրությունը',
  clear: 'Մաքրել',
  removeValue: (label: string): string => `Հեռացնել «${label}»`,
  selectedCount: (count: number): string => `Ընտրված է ${count} տարր`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Արդյունքներ չկան' : `${count} արդյունք`),
  limitReached: (max: number): string => `Հասել եք ընտրության սահմանաչափին (${max})`,
  search: 'Որոնել',
  close: 'Փակել',
  toggle: 'Ցույց տալ տարբերակները',
  selectedValues: 'Ընտրված արժեքներ',
  create: (text: string): string => `Ավելացնել «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Բեռնվում է…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Տարրեր չկան',
  noResults: 'Համընկնումներ չեն գտնվել',
  loading: 'Բեռնվում է…',
  loadError: 'Չհաջողվեց բեռնել տարրերը',
  retry: 'Նորից փորձել',
  searchLabel: 'Որոնել',
  selectAll: 'Ընտրել բոլորը',
  resultCount: { zero: 'Արդյունքներ չկան', one: '{count} արդյունք', other: '{count} արդյունք' },
  selectionLimit: 'Հասել եք ընտրության սահմանաչափին ({max})',
  moved: 'Տեղափոխված է՝ {label}, դիրքը՝ {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Առաջարկներ',
  noResults: 'Արդյունքներ չկան',
  loading: 'Բեռնվում է…',
  loadError: 'Չհաջողվեց բեռնել առաջարկները',
});
