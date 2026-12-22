'use client';

import { createContext, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import type { FieldData, FormInstance } from './types.js';

type Forms = Readonly<Record<string, FormInstance>>;

export interface FormProviderProps {
  /** A field of the named form changed. */
  readonly onFormChange?: ((name: string, info: { readonly changedFields: readonly FieldData[]; readonly forms: Forms }) => void) | undefined;
  /** A submit of the named form passed validation. */
  readonly onFormFinish?: ((name: string, info: { readonly values: object; readonly forms: Forms }) => void) | undefined;
  readonly children?: ReactNode;
}

interface Provider {
  readonly register: (name: string, form: FormInstance) => () => void;
  readonly changed: (name: string, fields: readonly FieldData[]) => void;
  readonly finished: (name: string, values: object) => void;
}

/** The enclosing `FormProvider` (internal). */
export const ProviderContext = createContext<Provider | null>(null);

/** Links the forms inside that have a `name`: their changes and submits are reported here with every form's instance. */
export function FormProvider(props: FormProviderProps): ReactNode {
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
  });
  const provider = useMemo<Provider>(() => {
    const forms: Record<string, FormInstance> = {};
    return {
      register: (name, form) => {
        forms[name] = form;
        return () => {
          if (forms[name] === form) delete forms[name];
        };
      },
      changed: (name, changedFields) => latest.current.onFormChange?.(name, { changedFields, forms: { ...forms } }),
      finished: (name, values) => latest.current.onFormFinish?.(name, { values, forms: { ...forms } }),
    };
  }, []);
  return <ProviderContext value={provider}>{props.children}</ProviderContext>;
}
