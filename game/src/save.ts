import type { Quest } from './replay';
export interface Story { times: Partial<Record<Quest, number>>; clocks: Partial<Record<Quest, number>>; pieces: number[]; met: boolean; out: boolean; thanked: boolean; talks: number; night: 0 | 1 | 2 | 3; bulbs: number[]; pipe: boolean; level: 1 | 2 | 3; taps: number[]; flint: 0 | 1 | 2 | 3; told: boolean; rice: 0 | 1 | 2; food: number[]; hat: number; deep: boolean; frog: boolean; captain: boolean; lobster: number; range: 0 | 1 | 2; best: number; snips: 0 | 1 | 2; snipsBest: number; look: 0 | 1 | 2 | 3; ride: 0 | 1 | 2; track: number; orders: 0 | 1 | 2; ordersBest: number; keys: 0 | 1 | 2 | 3; grabs: number } // look: not asked, climbing, bell rung, lookout. ride: not asked, trying, cooled off. orders: not asked, trying, crew. times: best per quest, in seconds. clocks: first tries still going on. snips: not mentioned, on the loose, caught. lobster: 1 said hello, 2 butter, 4 soaked, added up. keys: not asked, chasing Harold, got them, returned. hat: none, chef's, cowboy, black. range: not asked, trying, deputy. rice: not asked, fetching, served. night: not started, dark, all lit, done. flint: not met, met, rescued, thanked
const KEY = 'little-tank.story', testing = new URLSearchParams(location.search).has('test'); // ?test never touches the real save
export function loadSave(): Story {
  const fresh: Story = { times: {}, clocks: {}, pieces: [], met: false, out: false, thanked: false, talks: 0, night: 0, bulbs: [], pipe: false, level: 1, taps: [], flint: 0, told: false, rice: 0, food: [], hat: 0, deep: false, frog: false, captain: false, lobster: 0, range: 0, best: 0, snips: 0, snipsBest: 0, look: 0, ride: 0, track: 0, orders: 0, ordersBest: 0, keys: 0, grabs: 0 };
  if (testing) return fresh;
  try { const s = { ...fresh, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; s.hat = Number(s.hat); return s; } // the hat used to be true or false
  catch { return fresh; }
}
export function writeSave(s: Story) { if (!testing) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full or blocked: play on */ } }
export function clearSave() { if (!testing) localStorage.removeItem(KEY); }
