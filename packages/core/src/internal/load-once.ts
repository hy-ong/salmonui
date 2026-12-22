/**
 * A lazy module loader with one load per page (a load cache, not render
 * state). A failed load is not kept, so the next call retries.
 */
export function loadOnce<T>(load: () => Promise<T>): () => Promise<T> {
  let promise: Promise<T> | null = null;
  return () =>
    (promise ??= load().catch((error: unknown) => {
      promise = null;
      throw error;
    }));
}
