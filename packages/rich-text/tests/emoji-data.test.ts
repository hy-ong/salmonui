// Built-in emoji list: every entry is one fully qualified emoji, so text
// decoded with the wrong encoding or a missing U+FE0F fails.
import assert from 'node:assert/strict';
import { it } from 'node:test';
import { EMOJI } from '../dist/react/emoji-data.js';

it('the 60 built-in emoji are valid, fully qualified emoji', () => {
  assert.equal(EMOJI.length, 60);
  const emoji = new RegExp('^\\p{RGI_Emoji}$', 'v');
  assert.deepEqual(EMOJI.filter((e) => !emoji.test(e.emoji)).map((e) => e.name), []);
});
