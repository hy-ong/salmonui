// The markup Statistic and StatisticTimer share: title, prefix, value, suffix
// and the loading skeleton. No hooks, so it renders on either side of the
// client boundary.

import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode, Ref } from 'react';

export type StatisticTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';

export type StatisticPart = 'title' | 'content' | 'value' | 'prefix' | 'suffix';

/** Props of both Statistic and StatisticTimer. */
export interface StatisticBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'prefix' | 'children' | 'onChange'> {
  /** Label above the value. */
  readonly title?: ReactNode;
  /** Content before the value (an icon, an arrow, a currency sign). */
  readonly prefix?: ReactNode;
  /** Content after the value (a unit). */
  readonly suffix?: ReactNode;
  /** Color of the value, prefix and suffix. Default `'neutral'`. */
  readonly tone?: StatisticTone | undefined;
  /** Value font size. Default `'md'`. */
  readonly size?: 'sm' | 'md' | 'lg' | undefined;
  /** A skeleton in place of the value, and `aria-busy`. */
  readonly loading?: boolean | undefined;
  /** Extra class per part. */
  readonly classNames?: Partial<Record<StatisticPart, string>> | undefined;
  /** Inline style per part. */
  readonly styles?: Partial<Record<StatisticPart, CSSProperties>> | undefined;
  readonly ref?: Ref<HTMLDivElement> | undefined;
}

export interface StatisticFrameProps extends StatisticBaseProps {
  readonly children: ReactNode;
  /** `role="timer"` on the value. */
  readonly timer?: boolean | undefined;
  /** Keeps the value's width but hides it (`data-pending`). */
  readonly pending?: boolean | undefined;
}

const cx = (base: string, extra: string | undefined): string => (extra ? `${base} ${extra}` : base);

const filled = (node: ReactNode): boolean => node !== undefined && node !== null && node !== '' && typeof node !== 'boolean';

export function StatisticFrame(props: StatisticFrameProps): ReactElement {
  const { title, prefix, suffix, tone = 'neutral', size = 'md', loading, classNames, styles, children, timer, pending, className, ...rest } = props;
  return (
    <div
      {...rest}
      className={cx('salmon-statistic', className)}
      data-size={size}
      data-tone={tone}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
    >
      {filled(title) ? (
        <div className={cx('salmon-statistic-title', classNames?.title)} style={styles?.title}>
          {title}
        </div>
      ) : null}
      <div className={cx('salmon-statistic-content', classNames?.content)} style={styles?.content}>
        {loading ? (
          <span className="salmon-statistic-skeleton" aria-hidden="true" />
        ) : (
          <>
            {filled(prefix) ? (
              <span className={cx('salmon-statistic-prefix', classNames?.prefix)} style={styles?.prefix}>
                {prefix}
              </span>
            ) : null}
            <span
              className={cx('salmon-statistic-value', classNames?.value)}
              style={styles?.value}
              role={timer ? 'timer' : undefined}
              data-pending={pending || undefined}
            >
              {children}
            </span>
            {filled(suffix) ? (
              <span className={cx('salmon-statistic-suffix', classNames?.suffix)} style={styles?.suffix}>
                {suffix}
              </span>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
