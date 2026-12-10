// Table: a native, semantic `<table>` styled to match the Data Grid, for
// form-style tables whose cells hold input fields. A plain element with a
// class: no hooks, no context, no 'use client', so it renders in React Server
// Components.

import type { ReactElement, Ref, TableHTMLAttributes } from 'react';

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  readonly ref?: Ref<HTMLTableElement> | undefined;
}

/**
 * Semantic table (`.salmon-table`) inside a horizontally scrolling frame
 * (`.salmon-table-scroll`). Write the children as native `thead`, `tbody`,
 * `tfoot`, `tr`, `th` and `td`: there are no parts. Cells can hold input
 * fields, and Tab follows the native order. There is no sorting, paging,
 * virtualization or selection: use the Data Grid for those.
 */
export function Table(props: TableProps): ReactElement {
  const { children, className, ...rest } = props;
  return (
    <div className="salmon-table-scroll">
      <table {...rest} className={className ? `salmon-table ${className}` : 'salmon-table'}>
        {children}
      </table>
    </div>
  );
}
