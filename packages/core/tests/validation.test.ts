// compileValidationRules: date bounds.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { compileValidationRules } from '@salmonui/core/validation';

describe('compileValidationRules', () => {
  it('compares ISO date strings with ISO date bounds', () => {
    const min = compileValidationRules({ min: '2026-01-01' });
    assert.equal(min.validate('2026-05-01', {}).length, 0);
    assert.equal(min.validate('2025-12-31', {}).length, 1);
    const range = compileValidationRules({ range: ['2026-01-01', '2026-01-31'] });
    assert.equal(range.validate('2026-01-31', {}).length, 0);
    assert.equal(range.validate('2026-02-01', {}).length, 1);
  });
});
