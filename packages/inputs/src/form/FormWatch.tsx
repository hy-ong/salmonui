'use client';

import { useState, useSyncExternalStore, type ReactNode } from 'react';
import type { FormInstance } from './types.js';
import { useFormStore } from './useForm.js';

export interface FormWatchProps<Values extends object = Record<string, unknown>> {
  /** Render only when one of these values changes. Default: on every change of a value or a message. */
  readonly names?: readonly string[] | undefined;
  /** Default: the enclosing `Form`. */
  readonly form?: FormInstance<Values> | undefined;
  readonly children: (form: FormInstance<Values>) => ReactNode;
}

/** Renders a part of the form from its current values and messages. */
export function FormWatch<Values extends object = Record<string, unknown>>({ names, form, children }: FormWatchProps<Values>): ReactNode {
  const store = useFormStore(form, 'FormWatch');
  const [memo] = useState(() => ({ values: [] as readonly unknown[], count: 0 }));
  const read = (): number => {
    if (!names) return store.version;
    const values = names.map((name) => store.get(name));
    if (values.length !== memo.values.length || values.some((value, i) => !Object.is(value, memo.values[i]))) {
      memo.values = values;
      memo.count++;
    }
    return memo.count;
  };
  useSyncExternalStore(store.subscribe, read, read);
  return children(store.instance as unknown as FormInstance<Values>);
}
