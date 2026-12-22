import assert from 'node:assert/strict';
import { it } from 'node:test';
import { assignRef } from '../dist/internal/merge-ref.js';

it('assignRef returns the cleanup of a callback ref instead of dropping it', () => {
  const calls: string[] = [];
  const withCleanup = assignRef((v: string | null) => {
    calls.push(`set ${v}`);
    return () => void calls.push('cleanup');
  }, 'a');
  withCleanup?.();
  assert.deepEqual(calls, ['set a', 'cleanup'], 'the cleanup runs in place of the call with null');

  const plain: (string | null)[] = [];
  assignRef((v: string | null) => void plain.push(v), 'b')?.();
  assert.deepEqual(plain, ['b', null]);

  const object: { current: string | null } = { current: null };
  const detach = assignRef(object, 'c');
  assert.equal(object.current, 'c');
  detach?.();
  assert.equal(object.current, null);
});
