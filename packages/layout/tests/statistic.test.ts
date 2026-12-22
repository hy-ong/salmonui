import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { LocaleProvider } from '@salmonui/core/locale';
import { Statistic } from '@salmonui/layout/statistic';
import { formatDuration } from '../dist/statistic/format.js';

/** The text of the value span. */
const value = (html: string): string | undefined => /class="salmon-statistic-value"[^>]*>([^<]*)</.exec(html)?.[1];

describe('Statistic', () => {
  it('formats in en-US by default, or in the LocaleProvider locale', () => {
    assert.equal(value(renderToString(h(Statistic, { value: 1234567.891 }))), '1,234,567.891');
    assert.equal(value(renderToString(h(LocaleProvider, { locale: 'de-DE' }, h(Statistic, { value: 1234.5 })))), '1.234,5');
    assert.equal(value(renderToString(h(Statistic, { value: null }))), '-');
  });

  it('applies precision, separators, long decimal strings and formatValue', () => {
    assert.equal(value(renderToString(h(Statistic, { value: 1.005, precision: 2 }))), '1.01');
    assert.equal(value(renderToString(h(Statistic, { value: 1234.5, groupSeparator: ' ', decimalSeparator: ',' }))), '1 234,5');
    assert.equal(value(renderToString(h(Statistic, { value: '12345678901234567890.123456789' }))), '12,345,678,901,234,567,890.123456789');
    assert.equal(value(renderToString(h(Statistic, { value: 5, formatValue: (v) => `#${String(v)}` }))), '#5');
  });

  it('shows a skeleton while loading', () => {
    const html = renderToString(h(Statistic, { title: 'Users', value: 5, loading: true }));
    assert.match(html, /data-loading="true" aria-busy="true"/);
    assert.ok(html.includes('salmon-statistic-skeleton'));
    assert.equal(value(html), undefined);
  });

  it('renders a pending timer on the server', () => {
    const html = renderToString(h(Statistic.Timer, { value: 4_102_444_800_000 }));
    assert.match(html, /role="timer" data-pending="true">00:00:00</);
  });

  it('formats durations with the units of the format', () => {
    assert.equal(formatDuration(90_061_001, 'HH:mm:ss'), '25:01:01');
    assert.equal(formatDuration(90_061_001, 'D [days] HH:mm:ss.SSS'), '1 days 01:01:01.001');
    assert.equal(formatDuration(-5, 'm:ss'), '0:00');
  });
});
