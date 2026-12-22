'use client';

import { use, useState, useSyncExternalStore } from 'react';
import { FormContext } from '@salmonui/core/internal/field/context';
import { FormStore, storeOf } from './store.js';
import type { FieldPath, FieldPathValue, FormInstance } from './types.js';

/** The store of `form`, else of the enclosing `Form`. */
export function useFormStore(form: object | undefined, caller: string): FormStore {
  const context = use(FormContext);
  const store = form ? storeOf(form) : (context?.values as FormStore | undefined);
  if (!store) throw new Error(`${caller} needs a <Form> that holds its values: give the Form \`form\`, \`initialValues\` or \`onFinish\`, or pass the instance.`);
  return store;
}

/** An instance for `<Form form={form}>`: reads, writes, validates, resets and submits it from outside. */
export function useForm<Values extends object = Record<string, unknown>>(): FormInstance<Values> {
  const [store] = useState(() => new FormStore());
  return store.instance as unknown as FormInstance<Values>;
}

/** The instance of the enclosing `Form` (one that holds its values). */
export function useFormInstance<Values extends object = Record<string, unknown>>(): FormInstance<Values> {
  return useFormStore(undefined, 'useFormInstance()').instance as unknown as FormInstance<Values>;
}

const sameResult = (a: unknown, b: unknown): boolean => {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b || Object.getPrototypeOf(a) !== Object.getPrototypeOf(b) || (!Array.isArray(a) && Object.getPrototypeOf(a) !== Object.prototype)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && Object.is((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key]));
};

/** The current value of a field, or of a selector over all values; the component renders when it changes. */
export function useWatch<Values extends object, P extends FieldPath<Values>>(name: P, form: FormInstance<Values>): FieldPathValue<Values, P> | undefined;
export function useWatch<Values extends object, Result>(selector: (values: Values) => Result, form?: FormInstance<Values>): Result;
export function useWatch<T = unknown>(name: string): T | undefined;
export function useWatch(source: string | ((values: never) => unknown), form?: object): unknown {
  const store = useFormStore(form, 'useWatch()');
  const [memo] = useState(() => ({ version: -1, source: undefined as unknown, result: undefined as unknown }));
  const read = (): unknown => {
    if (typeof source === 'string') return store.get(source);
    if (memo.version !== store.version || memo.source !== source) {
      const next = source(store.fieldsValue(true) as never);
      if (!sameResult(memo.result, next)) memo.result = next;
      memo.version = store.version;
      memo.source = source;
    }
    return memo.result;
  };
  return useSyncExternalStore(store.subscribe, read, read);
}
