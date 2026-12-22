'use client';

// The one client island of Result: the built-in title, which reads the
// LocaleProvider (`result` family) that a server component cannot. It renders
// text only; the element around it is Result's.

import { useLocaleText } from '@salmonui/core/internal/locale';
import { RESULT_DEFAULT_LOCALE_TEXT, type ResultLocaleText } from './text.js';

/** @internal */
export function ResultTitle(props: { readonly textKey: keyof ResultLocaleText; readonly localeText: Partial<ResultLocaleText> | undefined }): string {
  return useLocaleText('result', props.localeText)?.[props.textKey] ?? RESULT_DEFAULT_LOCALE_TEXT[props.textKey];
}
