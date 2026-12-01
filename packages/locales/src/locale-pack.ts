// The type of a complete pack, derived from the English sources: they mark
// the texts that also take plural forms by writing them as
// `{ other: '...' }`. Erased at build time, so no pack loads another one.

type English = typeof import('./sources/en/buttons.js') &
  typeof import('./sources/en/calendars.js') &
  typeof import('./sources/en/charts.js') &
  typeof import('./sources/en/chat.js') &
  typeof import('./sources/en/core.js') &
  typeof import('./sources/en/data-grid.js') &
  typeof import('./sources/en/dropdowns.js') &
  typeof import('./sources/en/editors.js') &
  typeof import('./sources/en/gantt.js') &
  typeof import('./sources/en/inputs.js') &
  typeof import('./sources/en/kanban.js') &
  typeof import('./sources/en/layout.js') &
  typeof import('./sources/en/navigation.js') &
  typeof import('./sources/en/notifications.js') &
  typeof import('./sources/en/overlays.js') &
  typeof import('./sources/en/pdf-viewer.js') &
  typeof import('./sources/en/pivot-table.js') &
  typeof import('./sources/en/query-builder.js') &
  typeof import('./sources/en/rich-text.js') &
  typeof import('./sources/en/scheduler.js');

/** A `{param}` template, or plural forms (`=1`: exactly 1 in every language, where the component supports it). */
type Message =
  | string
  | {
      readonly '=1'?: string;
      readonly zero?: string;
      readonly one?: string;
      readonly two?: string;
      readonly few?: string;
      readonly many?: string;
      readonly other: string;
    };

/** Texts with more spellings than the English one shows. */
interface Alternatives {
  // One sentence for boards with swimlanes and one for boards without.
  kanban: Record<'position' | 'addCard', { readonly withLane: Message; readonly withoutLane: Message }>;
  // The English pack leaves these to the components (see sources/en/charts.ts).
  barcode: Record<'emptyValue' | 'unknownType', Message>;
  // Optional sentences that English leaves empty ('' composes the summary from the other texts).
  recurrenceEditor: Record<'monthlyOnLastDay' | 'yearlyOnLastDay' | 'yearlyOnDate', Message>;
}

type TextOf<T> = T extends string ? string : T extends { readonly other: string } ? Message : T;
type AlternativeOf<F, K> = F extends keyof Alternatives ? (K extends keyof Alternatives[F] ? Alternatives[F][K] : never) : never;

/**
 * A complete locale pack: every component family with every key. Check your
 * own pack with it (`const pack = { ... } satisfies LocalePack`); check
 * partial overrides with `StrictLocaleCatalog` of `@salmonui/core/locale`.
 */
export type LocalePack = {
  readonly [F in keyof English]: {
    readonly [K in keyof English[F]]: TextOf<English[F][K]> | AlternativeOf<F, K>;
  };
};
