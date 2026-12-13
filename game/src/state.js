import { mulberry32, seedNumber } from './random.js';
import { createMap } from './map.js';

export let state = null;
export function clearRun() { state = null; }
let uid = 0;
export const makeCard = (id, upgraded = false) => ({ id, upgraded, uid: ++uid });
export function newRun(seed) {
  uid = 0;
  const seedText = String(seed || `MOTH-${Date.now().toString(36).toUpperCase()}`).slice(0, 32);
  const rng = mulberry32(seedNumber(seedText));
  state = {
    seed: seedText, rng, screen: 'map', hp: 72, maxHp: 72, gold: 70,
    deck: [...Array.from({ length: 5 }, () => makeCard('slash')), ...Array.from({ length: 4 }, () => makeCard('guard')), makeCard('kindle')],
    relics: ['lantern'], map: createMap(rng), currentNode: null, floor: 0, combat: null,
    reward: null, room: null, busy: false, paused: document.hidden,
    stats: { battles: 0, elites: 0, cardsPlayed: 0, damageDealt: 0, turns: 0, goldEarned: 0 },
    startedAt: Date.now()
  };
  return state;
}
export function heal(amount) {
  const old = state.hp;
  state.hp = Math.min(state.maxHp, state.hp + amount);
  return state.hp - old;
}
export function earnGold(amount) { state.gold += amount; state.stats.goldEarned += amount; }
export function finishRoom() { state.screen = 'map'; state.room = null; state.combat = null; }
