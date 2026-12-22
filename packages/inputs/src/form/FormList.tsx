'use client';

import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { FieldBinding } from '@salmonui/core/internal/field/context';
import { useFormField } from '@salmonui/core/internal/field/form-field';
import type { FieldValidation } from '@salmonui/core/validation';
import { useFormStore } from './useForm.js';

/** One row of a `FormList`. */
export interface FormListRow {
  /** React key: stays with the row when rows are added, removed or moved. */
  readonly key: number;
  readonly index: number;
  /** Name path of the row (`users.0`): a field of the row is `${row.name}.first`. */
  readonly name: string;
}

export interface FormListActions {
  /** Adds a row at `index`, default at the end. */
  readonly add: (value?: unknown, index?: number) => void;
  readonly remove: (index: number | readonly number[]) => void;
  readonly move: (from: number, to: number) => void;
}

export interface FormListProps {
  /** Name path of the array. */
  readonly name: string;
  /** Rows on mount and after a reset, unless the form's `initialValues` have some. */
  readonly defaultValue?: readonly unknown[] | undefined;
  /** Rules of the array (`required`, `maxLength`, `validate`, ...; an empty array is empty): checked after a row is added, removed or moved, and on submit. */
  readonly validation?: FieldValidation | undefined;
  readonly children: (rows: readonly FormListRow[], actions: FormListActions, meta: { readonly errors: readonly string[]; readonly warnings: readonly string[] }) => ReactNode;
}

const NO_ROWS: readonly unknown[] = Object.freeze([]);
const noElement = (): null => null;

/** Fields for each entry of an array value. Needs a `Form` that holds its values. */
export function FormList({ name, defaultValue, validation, children }: FormListProps): ReactNode {
  const store = useFormStore(undefined, 'FormList');
  useState(() => store.initList(name, defaultValue ?? NO_ROWS));
  const [binding] = useState<FieldBinding>(() => ({ touched: false, initial: undefined, empty: NO_ROWS, propose: undefined }));
  useEffect(() => {
    // A nested list gets another name when its row moves.
    store.initList(name, defaultValue ?? NO_ROWS);
    const unbind = store.bind(name, binding);
    return () => {
      store.dropList(name);
      unbind();
    };
    // `defaultValue` is read when the list mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store, name, binding]);
  const read = (): readonly unknown[] => {
    const value = store.get(name);
    return Array.isArray(value) ? value : NO_ROWS;
  };
  const values = useSyncExternalStore(store.subscribe, read, read);
  const [errors, blur, { warnings }] = useFormField({ name, value: values, validation, element: noElement });
  const [changes, setChanges] = useState(0);
  // The rules run on the rows of this render.
  useEffect(() => {
    if (changes) blur();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changes]);

  /** Applies `edit` to the rows and to their keys alike. */
  const update = (edit: (list: unknown[], added: unknown) => void, value?: unknown): void => {
    const rows = read();
    const next = [...rows];
    const keys: (number | undefined)[] = [...store.keysOf(rows)];
    edit(next, value);
    edit(keys, undefined);
    store.changeList(name, next, keys);
    setChanges((n) => n + 1);
  };
  const keys = store.keysOf(values);
  return children(
    values.map((_, index) => ({ key: keys[index]!, index, name: `${name}.${index}` })),
    {
      add: (value, index) => update((list, added) => void list.splice(index ?? list.length, 0, added), value),
      remove: (index) => {
        const gone = new Set(Array.isArray(index) ? (index as readonly number[]) : [index as number]);
        update((list) => {
          const kept = list.filter((_, i) => !gone.has(i));
          list.splice(0, list.length, ...kept);
        });
      },
      move: (from, to) =>
        update((list) => {
          if (from === to || !(from in list) || !(to in list)) return;
          list.splice(to, 0, ...list.splice(from, 1));
        }),
    },
    { errors, warnings },
  );
}
