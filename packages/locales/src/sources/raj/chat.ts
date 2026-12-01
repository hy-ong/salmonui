// Rajasthani text of the @salmonui/chat families (Devanagari, Marwari-based
// standard). Rajasthani has no plural forms in CLDR: plural texts have
// `other`, and "=1" gives the singular noun. Sentences about a named person
// avoid verbs that agree with gender.

import type { LocalePack } from '../../locale-pack.js';

export const conversation: LocalePack['conversation'] = /* @__PURE__ */ Object.freeze({
  feedLabel: 'संदेसा',
  composerLabel: 'संदेसो',
  placeholder: 'संदेसो लिखो',
  send: 'भेजो',
  stop: 'रोको',
  attach: 'फाइलां जोड़ो',
  removeAttachment: 'हटावो: {name}',
  jumpToLatest: 'सै सूं नुवै संदेसै पर जावो',
  unread: { '=1': '1 नुवो संदेसो', other: '{count} नुवा संदेसा' },
  typingOne: '{name} रो लिखणो चालू है',
  typingTwo: '{first} अर {second} रो लिखणो चालू है',
  typingMany: { '=1': '{first} अर एक दूजै रो लिखणो चालू है', other: '{first} अर {count} दूजां रो लिखणो चालू है' },
  newMessage: '{author}: {text}',
  responseComplete: '{author}: {text}',
  messageActions: 'संदेसै रा काम',
  copy: 'कॉपी करो',
  reply: 'पडूत्तर देवो',
  pin: 'पिन करो',
  unpin: 'पिन हटावो',
  delete: 'मेटो',
  replyingTo: '{author} नै पडूत्तर',
  cancelReply: 'पडूत्तर रद्द करो',
  pinned: 'पिन करियोड़ो',
  forwarded: 'आगै भेज्योड़ो',
  status_sending: 'भेजीज रह्यो है',
  status_sent: 'भेज्यो',
  status_delivered: 'पूग्यो',
  status_read: 'बांच्यो',
  status_error: 'कोनी भेज्यो',
  retry: 'फेरूं कोसिस करो',
  loadingOlder: 'जूना संदेसा लोड हो रह्या है',
  suggestionsLabel: 'सुझाव',
  clear: 'साफ करो',
  dictate: 'बोलनै लिखावो',
  dictationUnsupported: 'इण ब्राउज़र में बोलनै लिखावणो उपलब्ध कोनी',
  edit: 'सुधारो',
  regenerate: 'फेरूं बणावो',
  helpful: 'काम रो',
  notHelpful: 'काम रो कोनी',
  previousResponse: 'पाछलो जवाब',
  nextResponse: 'अगलो जवाब',
  responseIndex: { other: '{count} मांय सूं {index}' },
  reasoning: 'विचार',
  tool: '{name}: {status}',
  toolRunning: 'चाल रह्यो है',
  toolDone: 'पूरो हुयो',
  toolError: 'नीं हो सक्यो',
  responding: 'जवाब बण रह्यो है',
});

export const inlineAssist: LocalePack['inlineAssist'] = /* @__PURE__ */ Object.freeze({
  label: 'AI सहायक',
  prompt: 'सवाल',
  placeholder: 'AI नै पूछो, या कमांड सारू / लिखो',
  send: 'भेजो',
  stop: 'रोको',
  accept: 'राखो',
  discard: 'छोडो',
  retry: 'फेरूं कोसिस करो',
  commands: 'कमांड',
  responseActions: 'जवाब रा काम',
  pending: 'सोच रह्यो है…',
  error: 'जवाब नीं आ सक्यो।',
  dictation: 'बोलनै लिखावो',
});

export const textSuggest: LocalePack['textSuggest'] = /* @__PURE__ */ Object.freeze({
  acceptHint: 'राखण सारू Tab दबावो',
});
