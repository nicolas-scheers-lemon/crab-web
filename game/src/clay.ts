/** Everything Clay says. */
export const NAME = 'Clay';
// Where each shell piece is, in the same order as World.addFlakes
const HINTS = [
  'One landed on a low dark rock, near the middle.', 'I saw one settle on top of the biggest rock.', 'One is stuck between the two tall pillars. You would have to bounce up there.',
  'One is right on top of the tallest pillar. Of course it is.', 'One is on a leaf, about halfway up the big plant.', 'One is on the very top leaf. I get dizzy thinking about it.',
  'One is just outside my pot. I can see it. I am not getting it.', 'One is on a small rock, over by the glass on the left.', 'One is floating above the little rock in the middle. Try a double jump.', 'One is on the sand, behind the big plant.',
];
export function hidingLines(first: boolean, missing: number[], talks: number): string[] {
  const left = missing.length, got = HINTS.length - left, hint = HINTS[missing[talks % left]];
  if (first) return ['...', 'Hello? No, wait. Don\'t look!', 'My shell broke. Ten pieces, all over the tank.', 'I\'m not coming out without it. I\'m all... soft.',
    'If you find the pieces, I\'d be very grateful. From in here.', hint];
  const count = got === 0 ? 'No pieces yet? That\'s fine. I like the dark. Mostly.' : left === 1 ? 'Just one left? Oh dear. I\'ll have to be brave soon.' : left <= 3 ? `Only ${left} left! I've started practising my walk.` : `${got} found, ${left} to go. I'll be here. Being soft.`;
  return [count, hint];
}
export const REUNION = ['You found them. You found all of them!', 'And it fits! Go on, look at it from the back.', 'I\'m Clay, by the way. I live in the pot.', 'You\'re the first neighbour I\'ve ever had. Which is good, because I have a small favour to ask.'];
export const NIGHT_START = ['It\'s nearly bedtime. The big light goes off, and then it gets very, very dark.', 'There used to be glow bulbs all over the tank. Mine is the only one still going.',
  'Would you carry a spark to the others? It fades quickly, so don\'t dawdle.', 'Touching any lit bulb makes the spark fresh again. So you can go a bit further each time.', 'Oh! There it goes. Here, take this. Good luck!'];
const BULB_HINTS = ['', 'There\'s one on the little rock in the middle. Start there, it\'s close.', 'There\'s one on the low dark rock, on the left.', 'There\'s one on top of the biggest rock. Light the low one first, so you have a fresh spark.',
  'There\'s one on a leaf, about halfway up the big plant.', 'There\'s one on top of the shorter pillar. Bounce fast.', 'The last sort of place you\'d want to go in the dark: the very top leaf.'];
export function nightLines(unlit: number[], talks: number): string[] {
  const n = unlit.length; return [n === 1 ? 'Only one bulb left! I can nearly see my own claws.' : n === BULB_HINTS.length - 1 ? 'It is SO dark. Touch my bulb by the pot if you need a spark.' : `${n} bulbs to go. It\'s getting cosier already.`, BULB_HINTS[unlit[talks % n]]];
}
export const NIGHT_DONE = ['Look at that. The whole tank is glowing.', 'I used to hide in the pot when it got dark. Tonight I stayed out here the whole time.', 'Well. I closed my eyes a bit.', 'Let\'s leave them lit. Then I\'ll always know where you are. Oh, it\'s morning!'];
const CHATS = [
  ['I slept outside the pot last night. Outside!', 'Your bulbs are very good company.'],
  ['The big light went on this morning. It does that.', 'I think it likes us.'], ['I went for a walk today. All the way to there.', 'And then back. Lovely.'], ['Have you been to the top leaf? What\'s it like?', 'No, don\'t tell me. I\'ll go one day.'],
  ['I\'m thinking of redecorating.', 'The tank could do with a few nice things, don\'t you think?'], ['You jump a lot.', 'I respect that.'],
];
export const chatLines = (n: number) => CHATS[n % CHATS.length];
