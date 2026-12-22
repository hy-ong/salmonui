// The link at the selection, for the link forms of both editors.
import type { EditorState } from 'prosemirror-state';
import type { Mark } from 'prosemirror-model';

export interface LinkAttrs {
  readonly href: string;
  readonly title: string | null;
  readonly target: string | null;
}

/** Attributes of the link at the caret or of the first link in the selection, else null. */
export function linkAt(state: EditorState): LinkAttrs | null {
  const { $from, from, to, empty } = state.selection;
  const attrs = (marks: readonly Mark[] | undefined) => (marks?.find((mark) => mark.type.name === 'link')?.attrs as LinkAttrs | undefined) ?? null;
  if (empty) return attrs($from.marks()) ?? attrs($from.nodeBefore?.marks);
  let found: LinkAttrs | null = null;
  state.doc.nodesBetween(from, to, (node) => {
    found ??= attrs(node.marks);
  });
  return found;
}
