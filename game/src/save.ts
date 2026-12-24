export interface Story { pieces: number[]; met: boolean; out: boolean; thanked: boolean; talks: number; night: 0 | 1 | 2 | 3; bulbs: number[]; pipe: boolean; level: 1 | 2 | 3; taps: number[]; flint: 0 | 1 | 2 | 3; told: boolean; rice: 0 | 1 | 2; food: number[]; hat: number; deep: boolean; frog: boolean; captain: boolean; range: 0 | 1 | 2; best: number } // hat: none, chef's, cowboy. range: not asked, trying, deputy. rice: not asked, fetching, served. night: not started, dark, all lit, done. flint: not met, met, rescued, thanked
const KEY = 'little-tank.story', testing = new URLSearchParams(location.search).has('test'); // ?test never touches the real save
export function loadSave(): Story {
  const fresh: Story = { pieces: [], met: false, out: false, thanked: false, talks: 0, night: 0, bulbs: [], pipe: false, level: 1, taps: [], flint: 0, told: false, rice: 0, food: [], hat: 0, deep: false, frog: false, captain: false, range: 0, best: 0 };
  if (testing) return fresh;
  try { const s = { ...fresh, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; s.hat = Number(s.hat); return s; } // the hat used to be true or false
  catch { return fresh; }
}
export function writeSave(s: Story) { if (!testing) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage full or blocked: play on */ } }
export function clearSave() { if (!testing) localStorage.removeItem(KEY); }
