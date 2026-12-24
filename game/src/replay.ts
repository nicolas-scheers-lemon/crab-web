/** Playing a finished quest again, against the clock. */
export type Quest = 'pieces' | 'night' | 'taps' | 'rice' | 'keys' | 'race' | 'tub';
/** Seconds as 1:02.3 */
export const clock = (s: number) => { const t = Math.round(s * 10); return `${Math.floor(t / 600)}:${String(Math.floor(t / 10) % 60).padStart(2, '0')}.${t % 10}`; };
export const TITLES: Record<Quest, string> = { pieces: 'The shell pieces', night: 'The glow bulbs', taps: 'The air taps', rice: 'The ingredients', keys: 'The car keys', race: 'The jellyfish race', tub: 'The hot tub ride' };
/** Asked after the usual chat, once a character has nothing left to do. */
export const ASK = {
  clay: 'Shall we do one of our adventures again? I\'ll count the seconds. I\'m good at sitting still and counting.', flint: 'I could climb back up there. If you wanted to rescue me again. For practice. YOUR practice.',
  chef: 'I could cook another one. The ingredients never stay put anyway. How fast are you?', frog: 'Harold is looking at the keys again. We could let him have a head start and time you.',
  captain: 'Care to climb up again, lookout? Somebody may have moved the sofa.', lobster: 'Shall we take the tub out again? I have warmed right back up.', mate: 'Set sail again? Set sail again?',
  sheriff: 'Another round, deputy?', snips: 'So? Shall we?',
};
/** Said when a timed run is over. */
const AFTER: Record<Quest, [better: string, slower: string]> = {
  pieces: ['I was hardly soft at all!', 'No hurry. I had a little nap in there.'], night: ['It was barely even dark!', 'I only closed my eyes for most of it.'],
  taps: ['I had only JUST started panicking!', 'I waved at you eleven times. Not that I was counting.'], rice: ['The rice is still warm. That has never happened before.', 'The rice went cold. Rice forgives. Rice waits.'],
  keys: ['Harold says he slipped. Harold is a slug. That is all he does.', 'Harold is telling everyone he let you win.'],
  race: ['Eight arms, and not one of them could follow you!', 'The jellyfish say you are heavy. They say it nicely.'], tub: ['My shades nearly came off!', 'A scenic route. I approve. I saw the frog twice.'],
};
export function timeLines(q: Quest, time: number, old?: number): string[] {
  const better = old === undefined || time < old, score = old === undefined ? `${clock(time)}! Now that is a time to beat.` : better ? `${clock(time)}! That beats your old best of ${clock(old)}.` : `${clock(time)}. Your best is still ${clock(old)}.`;
  return [score, AFTER[q][better ? 0 : 1]];
}
