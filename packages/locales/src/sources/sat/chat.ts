// Santali (Ol Chiki) text of the @salmonui/chat families. Santali plural
// categories are one, two and other; counted nouns do not change, but verbs
// agree with people in the dual (-kin) and plural (-ko).

import type { LocalePack } from '../../locale-pack.js';

export const conversation: LocalePack['conversation'] = /* @__PURE__ */ Object.freeze({
  feedLabel: 'ᱠᱷᱚᱵᱚᱨ ᱠᱚ',
  composerLabel: 'ᱠᱷᱚᱵᱚᱨ',
  placeholder: 'ᱢᱤᱫ ᱠᱷᱚᱵᱚᱨ ᱚᱞ ᱢᱮ',
  send: 'ᱠᱩᱞ',
  stop: 'ᱛᱤᱝᱜᱩ',
  attach: 'ᱨᱮᱫ ᱥᱮᱞᱮᱫ',
  removeAttachment: '{name} ᱚᱪᱚᱜ',
  jumpToLatest: 'ᱱᱟᱶᱟ ᱠᱷᱚᱵᱚᱨ ᱛᱮ ᱪᱟᱞᱟᱜ',
  unread: { one: '{count} ᱱᱟᱶᱟ ᱠᱷᱚᱵᱚᱨ', two: '{count} ᱱᱟᱶᱟ ᱠᱷᱚᱵᱚᱨ', other: '{count} ᱱᱟᱶᱟ ᱠᱷᱚᱵᱚᱨ' },
  typingOne: '{name} ᱚᱞ ᱮᱫᱟᱭ',
  typingTwo: '{first} ᱟᱨ {second} ᱚᱞ ᱮᱫᱟᱠᱤᱱ',
  // One other person makes two writers (dual), more make a plural.
  typingMany: { one: '{first} ᱟᱨ ᱮᱴᱟᱜ {count} ᱦᱚᱲ ᱚᱞ ᱮᱫᱟᱠᱤᱱ', two: '{first} ᱟᱨ ᱮᱴᱟᱜ {count} ᱦᱚᱲ ᱚᱞ ᱮᱫᱟᱠᱚ', other: '{first} ᱟᱨ ᱮᱴᱟᱜ {count} ᱦᱚᱲ ᱚᱞ ᱮᱫᱟᱠᱚ' },
  newMessage: '{author}: {text}',
  responseComplete: '{author}: {text}',
  messageActions: 'ᱠᱷᱚᱵᱚᱨ ᱠᱟᱹᱢᱤ',
  copy: 'ᱱᱚᱠᱚᱞ',
  reply: 'ᱛᱮᱞᱟ',
  pin: 'ᱯᱤᱱ',
  unpin: 'ᱯᱤᱱ ᱚᱪᱚᱜ',
  delete: 'ᱜᱮᱫ ᱜᱤᱰᱤ',
  replyingTo: 'ᱛᱮᱞᱟ ᱮᱢ ᱠᱟᱱᱟ: {author}',
  cancelReply: 'ᱛᱮᱞᱟ ᱵᱟᱹᱛᱤᱞ',
  pinned: 'ᱯᱤᱱ ᱟᱠᱟᱱᱟ',
  forwarded: 'ᱯᱷᱚᱨᱣᱟᱨᱰ ᱟᱠᱟᱱᱟ',
  status_sending: 'ᱠᱩᱞ ᱠᱟᱱᱟ',
  status_sent: 'ᱠᱩᱞ ᱮᱱᱟ',
  status_delivered: 'ᱥᱮᱴᱮᱨ ᱮᱱᱟ',
  status_read: 'ᱯᱟᱲᱦᱟᱣ ᱮᱱᱟ',
  status_error: 'ᱵᱟᱝ ᱠᱩᱞ ᱮᱱᱟ',
  retry: 'ᱫᱩᱦᱲᱟᱹ ᱪᱮᱥᱴᱟ',
  loadingOlder: 'ᱢᱟᱨᱮ ᱠᱷᱚᱵᱚᱨ ᱞᱟᱫᱮ ᱠᱟᱱᱟ',
  suggestionsLabel: 'ᱥᱟᱞᱦᱟ ᱠᱚ',
  clear: 'ᱢᱮᱴᱟᱣ',
  dictate: 'ᱨᱚᱲ ᱛᱮ ᱚᱞ',
  dictationUnsupported: 'ᱱᱚᱶᱟ ᱵᱽᱨᱟᱣᱡᱟᱨ ᱨᱮ ᱨᱚᱲ ᱛᱮ ᱚᱞ ᱵᱟᱝ ᱧᱟᱢᱚᱜ ᱠᱟᱱᱟ',
  edit: 'ᱥᱟᱯᱲᱟᱣ',
  regenerate: 'ᱫᱩᱦᱲᱟᱹ ᱛᱮᱭᱟᱨ',
  helpful: 'ᱜᱚᱲᱚ ᱮᱱᱟ',
  notHelpful: 'ᱵᱟᱝ ᱜᱚᱲᱚ ᱮᱱᱟ',
  previousResponse: 'ᱢᱟᱲᱟᱝ ᱛᱮᱞᱟ',
  nextResponse: 'ᱛᱟᱭᱚᱢ ᱛᱮᱞᱟ',
  responseIndex: { one: '{index}/{count}', two: '{index}/{count}', other: '{index}/{count}' },
  reasoning: 'ᱩᱭᱦᱟᱹᱨ',
  tool: '{name}: {status}',
  toolRunning: 'ᱪᱟᱞᱟᱜ ᱠᱟᱱᱟ',
  toolDone: 'ᱯᱩᱨᱟᱹᱣ ᱮᱱᱟ',
  toolError: 'ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
  responding: 'ᱛᱮᱞᱟ ᱛᱮᱭᱟᱨ ᱠᱟᱱᱟ',
});

export const inlineAssist: LocalePack['inlineAssist'] = /* @__PURE__ */ Object.freeze({
  label: 'AI ᱜᱚᱲᱚᱭᱤᱡ',
  prompt: 'ᱯᱨᱚᱢᱯᱴ',
  placeholder: 'AI ᱠᱩᱞᱤ ᱢᱮ, ᱥᱮ ᱦᱩᱠᱩᱢ ᱞᱟᱹᱜᱤᱫ / ᱚᱞ ᱢᱮ',
  send: 'ᱠᱩᱞ',
  stop: 'ᱛᱤᱝᱜᱩ',
  accept: 'ᱦᱟᱛᱟᱣ',
  discard: 'ᱵᱟᱹᱜᱤ',
  retry: 'ᱫᱩᱦᱲᱟᱹ ᱪᱮᱥᱴᱟ',
  commands: 'ᱦᱩᱠᱩᱢ ᱠᱚ',
  responseActions: 'ᱛᱮᱞᱟ ᱠᱟᱹᱢᱤ',
  pending: 'ᱩᱭᱦᱟᱹᱨ ᱠᱟᱱᱟ…',
  error: 'ᱛᱮᱞᱟ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ ᱾',
  dictation: 'ᱨᱚᱲ ᱛᱮ ᱚᱞ',
});

export const textSuggest: LocalePack['textSuggest'] = /* @__PURE__ */ Object.freeze({
  acceptHint: 'ᱦᱟᱛᱟᱣ ᱞᱟᱹᱜᱤᱫ Tab',
});
