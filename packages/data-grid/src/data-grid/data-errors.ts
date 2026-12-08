// `onError` with `action: 'data'` (data failures): fires once for each failed read, also when
// the status was already `error` (a silent refresh keeps it while it reads). One status selector
// per grid; the event is allocated only when `onError` is bound.

import { gridEvent } from '@salmonui/core/internal/events';
import type { DataGridInstance } from './instance.js';
import type { DataGridErrorEvent } from './query-types.js';

/** Subscribes the data error event after mount; returns the teardown. */
export function mountDataErrorEvents<Row>(instance: DataGridInstance<Row>): () => void {
  const engine = instance.engine;
  return engine.subscribeSelector(
    // The data snapshot changes identity with each failure.
    (s) => (s.data.status === 'error' ? s.data : null),
    (failed) => {
      const handler = instance.props.onError;
      if (!failed || !handler) return;
      const raw = failed.error;
      const error = raw instanceof Error ? raw : new Error(String(raw ?? 'Data error'));
      handler(gridEvent<DataGridErrorEvent>('error', 'api', { error, action: 'data' }));
    },
  );
}
