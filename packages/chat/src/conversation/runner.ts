// Adapter runner: a Promise result is one
// final response, an AsyncIterable streams. Chunks go to the store's stream
// buffer (flushed once per animation frame); a chunk that arrives after the
// signal aborted is dropped. No React, no DOM globals.

import { runStream } from '../internal/stream-run.js';
import type { ConversationStore } from './store.js';
import type { ConversationAdapter, ConversationMessage, ConversationRequest } from './types.js';

export type RunOutcome = ({ readonly status: 'done' | 'aborted' } | { readonly status: 'error'; readonly error: unknown }) & {
  readonly text: string;
  /** The committed response for the message before the run (null drops it); the chat default when absent. */
  readonly apply?: (message: ConversationMessage) => ConversationMessage | null;
};

/** Runs `adapter` for `request`, streaming into `store` under message `id`. Never throws; an abort resolves at once, whatever the adapter does with the signal. */
export async function runAdapter(adapter: ConversationAdapter, request: ConversationRequest, id: string, store: ConversationStore, signal: AbortSignal): Promise<RunOutcome> {
  store.startStream(id);
  // A newer response may own the stream buffer; this run then only keeps its own text.
  const mine = (): boolean => store.getStream()?.id === id;
  const outcome = await runStream(() => adapter(request, { signal }), signal, {
    text(delta) {
      if (mine()) store.pushStream(delta);
    },
  });
  if (mine()) store.endStream();
  return outcome;
}
