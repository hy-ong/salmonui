// Key bindings and input rules. `keyBindings` overrides the
// default table.
import { baseKeymap, chainCommands, createParagraphNear, exitCode, liftEmptyBlock, newlineInCode, splitBlock, splitBlockAs } from 'prosemirror-commands';
import { InputRule, inputRules, wrappingInputRule } from 'prosemirror-inputrules';
import { keymap } from 'prosemirror-keymap';
import { splitListItem } from 'prosemirror-schema-list';
import { goToNextCell } from 'prosemirror-tables';
import type { Command, Plugin } from 'prosemirror-state';
import { canJoin, findWrapping } from 'prosemirror-transform';
import type { NodeType, Schema } from 'prosemirror-model';
import { canBecome } from './plugins.js';
import type { RichTextKeyBindings } from './types.js';

/** Default shortcut table: key -> command or action id. */
export const DEFAULT_KEY_BINDINGS: Readonly<Record<string, string>> = Object.freeze({
  'Mod-b': 'bold',
  'Mod-i': 'italic',
  'Mod-u': 'underline',
  'Mod-Shift-s': 'strike',
  'Mod-Shift-u': 'uppercase',
  'Mod-Shift-l': 'lowercase',
  'Mod-Shift-=': 'superscript',
  'Mod-=': 'subscript',
  'Mod-`': 'code',
  'Mod-k': 'link',
  'Mod-Shift-i': 'image',
  'Mod-Shift-e': 'table',
  'Mod-l': 'alignLeft',
  'Mod-e': 'alignCenter',
  'Mod-r': 'alignRight',
  'Mod-j': 'alignJustify',
  'Mod-Shift-o': 'orderedList',
  'Mod-Alt-o': 'unorderedList',
  'Mod-]': 'indent',
  'Mod-[': 'outdent',
  'Mod-z': 'undo',
  'Mod-y': 'redo',
  'Mod-Shift-z': 'redo',
  'Mod-Shift-r': 'clearFormat',
  'Mod-Shift-f': 'fullscreen',
  'Mod-Shift-h': 'sourceCode',
  'Alt-Shift-c': 'copyFormat',
  'Alt-Shift-v': 'applyFormat',
  'Mod-Alt-0': 'paragraph',
  'Mod-Alt-1': 'heading1',
  'Mod-Alt-2': 'heading2',
  'Mod-Alt-3': 'heading3',
  Escape: 'cancelFormatPainter',
});

export interface KeymapOptions {
  readonly enterKey?: 'p' | 'div' | 'br' | undefined;
  readonly shiftEnterKey?: 'p' | 'div' | 'br' | undefined;
  readonly tabKey?: 'indent' | 'focus' | undefined;
  readonly keyBindings?: RichTextKeyBindings | undefined;
  readonly extensionBindings?: readonly Readonly<Record<string, string | Command>>[];
  /** Runs a command or action id; false when unknown or not applied. */
  run(id: string): boolean;
}

export function keymaps(schema: Schema, options: KeymapOptions): Plugin[] {
  const table: Record<string, Command> = {};
  const merged: Record<string, string | false | (() => boolean)> = { ...DEFAULT_KEY_BINDINGS, ...options.keyBindings };
  for (const [key, value] of Object.entries(merged)) {
    if (value === false) continue;
    table[key] = typeof value === 'function' ? () => value() : () => options.run(value);
  }
  const hardBreak: Command = (state, dispatch) => {
    const br = schema.nodes['hard_break'];
    if (!br || state.selection.$from.parent.type.spec.code) return false;
    dispatch?.(state.tr.replaceSelectionWith(br.create()).scrollIntoView());
    return true;
  };
  const listItem = schema.nodes['list_item']!;
  const taskItem = schema.nodes['task_item']!;
  // Inside a caption the rest becomes a paragraph: a plain split would copy the figure with its image.
  const splitCaption: Command = (state, dispatch) =>
    state.selection.$from.parent.type.name === 'figure' && splitBlockAs((_node, atEnd, $from) => (atEnd || $from.parentOffset === 0 ? null : { type: schema.nodes['paragraph']! }))(state, dispatch);
  // A new checklist item starts unchecked.
  const paragraphBreak = chainCommands(newlineInCode, splitListItem(listItem), splitListItem(taskItem, { checked: false }), createParagraphNear, liftEmptyBlock, splitCaption, splitBlock);
  const enter = options.enterKey === 'br' ? chainCommands(newlineInCode, hardBreak) : paragraphBreak;
  const shiftEnter = options.shiftEnterKey === 'p' || options.shiftEnterKey === 'div' ? paragraphBreak : chainCommands(exitCode, hardBreak);
  const editing: Record<string, Command> = { Enter: enter, 'Shift-Enter': shiftEnter };
  if (options.tabKey === 'indent') {
    editing['Tab'] = chainCommands(goToNextCell(1), () => options.run('indent'), () => true);
    editing['Shift-Tab'] = chainCommands(goToNextCell(-1), () => options.run('outdent'), () => true);
  }
  const extensions = (options.extensionBindings ?? []).map((bindings) =>
    keymap(Object.fromEntries(Object.entries(bindings).map(([key, value]) => [key, typeof value === 'string' ? () => options.run(value) : value]))),
  );
  return [...extensions, keymap(table), keymap(editing), keymap(baseKeymap)];
}

export function rules(schema: Schema, extra: readonly InputRule[]): Plugin {
  const n = schema.nodes;
  // Turns the text block into `type` and keeps its block id; not in a figure caption, which would lose the image.
  const blockRule = (match: RegExp, type: NodeType, attrs: (m: RegExpMatchArray) => Record<string, unknown>): InputRule =>
    new InputRule(match, (state, m, start, end) => {
      const $start = state.doc.resolve(start);
      if (!canBecome(state.doc, $start.before(), type)) return null;
      return state.tr.delete(start, end).setBlockType(start, start, type, { ...attrs(m), blockId: $start.parent.attrs['blockId'] ?? null });
    });
  const list: InputRule[] = [
    wrappingInputRule(/^\s*>\s$/, n['blockquote']!),
    wrappingInputRule(/^\s*([-+*])\s$/, n['bullet_list']!),
    wrappingInputRule(/^(\d+)\.\s$/, n['ordered_list']!, (m) => ({ start: Number(m[1]) }), (m, node) => node.childCount + Number(node.attrs['start']) === Number(m[1])),
    wrappingInputRule(/^\[ ?\]\s$/, n['task_list']!),
    // `[x] ` starts a checked item (`wrappingInputRule` sets attributes of the list only).
    new InputRule(/^\[x\]\s$/, (state, _match, start, end) => {
      const tr = state.tr.delete(start, end);
      const range = tr.doc.resolve(start).blockRange();
      const wrapping = range && findWrapping(range, n['task_list']!);
      if (!range || !wrapping) return null;
      tr.wrap(range, wrapping.map((w) => (w.type === n['task_item'] ? { type: w.type, attrs: { ...w.attrs, checked: true } } : w)));
      if (tr.doc.resolve(start - 1).nodeBefore?.type === n['task_list'] && canJoin(tr.doc, start - 1)) tr.join(start - 1);
      return tr;
    }),
    blockRule(/^(#{1,6})\s$/, n['heading']!, (m) => ({ level: m[1]!.length })),
    blockRule(/^```([\w+#-]*)\s$/, n['code_block']!, (m) => ({ language: m[1] || null })),
    ...extra,
  ];
  return inputRules({ rules: list });
}
