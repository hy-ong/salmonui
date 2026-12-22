'use client';

// The one client island of EmptyState: its default text comes from the
// nearest LocaleProvider, which only a client component can read. Rendered
// only when the EmptyState has neither a title nor a description.

import type { ReactNode } from 'react';
import { useLocaleText } from '@salmonui/core/internal/locale';
import type { EmptyStateLocaleText } from './EmptyState.js';

export function EmptyStateDefaultText(props: { readonly localeText: EmptyStateLocaleText | undefined }): ReactNode {
  const localeText = useLocaleText('emptyState', props.localeText);
  return localeText?.noData ?? 'No data';
}
