import assert from 'node:assert/strict';
import { it } from 'node:test';
import { loadOnce } from '../dist/internal/load-once.js';

it('loadOnce shares a load and retries after a failed one', async () => {
  let calls = 0;
  const load = loadOnce(() => (++calls === 1 ? Promise.reject(new Error('offline')) : Promise.resolve(calls)));
  const first = load();
  assert.equal(load(), first);
  await assert.rejects(first, /offline/);
  assert.equal(await load(), 2);
  assert.equal(await load(), 2);
});
