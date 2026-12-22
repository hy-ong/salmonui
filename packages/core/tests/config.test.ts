import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement as h, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { ConfigProvider, useConfig } from '@salmonui/core/config';
import { TEXT_CONTROL, useFormControl } from '../dist/internal/field/form-control.js';

/** Renders `read` inside the given tree and returns what it captured. */
function capture<T>(wrap: (child: ReactNode) => ReactNode, read: () => T): T {
  let out: T | undefined;
  function Probe(): null {
    out = read();
    return null;
  }
  renderToString(wrap(h(Probe)));
  return out as T;
}

describe('ConfigProvider', () => {
  it('merges nested providers entry by entry', () => {
    const wrap = (c: ReactNode) => h(ConfigProvider, { size: 'sm', disabled: true }, h(ConfigProvider, { disabled: false, variant: 'filled' }, c));
    const { size, disabled, variant } = capture(wrap, useConfig);
    assert.deepEqual({ size, disabled, variant }, { size: 'sm', disabled: false, variant: 'filled' });
    assert.deepEqual(capture((c) => c, useConfig), {});
  });

  it('fills size and disabled of a field; own props win and nothing to fill keeps the object', () => {
    const wrap = (c: ReactNode) => h(ConfigProvider, { size: 'lg', disabled: true }, c);
    const props = { name: 'a' };
    assert.deepEqual(capture(wrap, () => useFormControl(props, TEXT_CONTROL)), { name: 'a', size: 'lg', disabled: true });
    const own = { size: 'sm', disabled: false };
    assert.equal(capture(wrap, () => useFormControl(own, TEXT_CONTROL)), own);
    assert.equal(capture((c) => c, () => useFormControl(props, TEXT_CONTROL)), props);
  });

  it('renders an element only with direction', () => {
    assert.equal(renderToString(h(ConfigProvider, { size: 'sm' }, 'x')), 'x');
    assert.equal(renderToString(h(ConfigProvider, { direction: 'rtl' }, 'x')), '<div dir="rtl" style="display:contents">x</div>');
  });
});
