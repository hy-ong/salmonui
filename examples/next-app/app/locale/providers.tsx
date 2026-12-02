'use client';

// The LocaleProvider with the zh-Hant pack in a client wrapper: the pack has function-valued keys, which cannot cross from a
// Server Component to a Client Component as props.
import type { ReactNode } from 'react';
import { LocaleProvider } from '@salmonui/core/locale';
import { zhHant } from '@salmonui/locales/zh-Hant';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider locale="zh-Hant" localeText={zhHant}>
      {children}
    </LocaleProvider>
  );
}
