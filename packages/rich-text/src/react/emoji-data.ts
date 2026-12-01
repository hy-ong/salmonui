// Built-in emoji list: a small set, loaded as a lazy chunk; pass
// `emojiList` for a full set.
import type { RichTextEmoji } from './types.js';

const RAW =
  '😀 grinning smile happy|😃 smiley happy|😄 smile happy joy|😁 grin|😆 laughing|😅 sweat_smile|😂 joy tears laugh|🙂 slight_smile|😉 wink|😊 blush|😍 heart_eyes love|🤔 thinking|😐 neutral|😴 sleeping|😎 sunglasses cool|😢 cry sad|😭 sob|😡 angry rage|😮 open_mouth surprise|🤗 hug|👍 thumbsup like yes|👎 thumbsdown no|👏 clap applause|🙌 raised_hands|🙏 pray thanks please|💪 muscle strong|👋 wave hello bye|👀 eyes look|🎉 tada party celebrate|🎂 cake birthday|🎁 gift present|🔥 fire hot|⭐ star|✨ sparkles|❤️ heart love|💔 broken_heart|💯 hundred|✅ check done yes|❌ x cross no|⚠️ warning|❓ question|❗ exclamation|💡 bulb idea|📌 pushpin pin|📎 paperclip attach|📝 memo note|📅 calendar date|⏰ alarm clock time|🚀 rocket launch|🐛 bug|🔒 lock secure|🔑 key|📈 chart_up growth|📉 chart_down|☕ coffee|🍕 pizza|🌞 sun|🌧️ rain|❄️ snowflake cold|🌈 rainbow';

export const EMOJI: readonly RichTextEmoji[] = RAW.split('|').map((entry) => {
  const [emoji, name, ...keywords] = entry.split(' ');
  return { emoji: emoji!, name: name!, keywords };
});
