// The built-in titles of Result and their `localeText` type. A plain module:
// the client title island and the locale checks both read it.

/** Strings of `Result`: the built-in title of each status. */
export interface ResultLocaleText {
  /** Default `"Success"`. */
  success: string;
  /** Default `"Error"`. */
  error: string;
  /** Default `"Information"`. */
  info: string;
  /** Default `"Warning"`. */
  warning: string;
  /** Status 404. Default `"Page not found"`. */
  notFound: string;
  /** Status 403. Default `"Access denied"`. */
  forbidden: string;
  /** Status 500. Default `"Server error"`. */
  serverError: string;
}

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly result?: Partial<ResultLocaleText> | undefined;
  }
}

/** @internal */
export const RESULT_DEFAULT_LOCALE_TEXT: ResultLocaleText = Object.freeze({
  success: 'Success',
  error: 'Error',
  info: 'Information',
  warning: 'Warning',
  notFound: 'Page not found',
  forbidden: 'Access denied',
  serverError: 'Server error',
});
