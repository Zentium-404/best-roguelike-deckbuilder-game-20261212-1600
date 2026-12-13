import { state, heal, earnGold } from './state.js';
import { CARDS, cardValue, rewardCards } from './cards.js';
import { createEnemies, intentDamage } from './enemies.js';
import { shuffle } from './random.js';
import { offerRelic } from './relics.js';

export function beginCombat(type) {
  state.combat = {
    type, turn: 0, energy: 3, block: 0, strength: state.relics.includes('fang') ? 1 : 0,
    dexterity: state.relics.includes('spool') ? 1 : 0, weak: 0, vulnerable: 0, startBlock: 0,
    draw: shuffle(state.deck.map(c => ({ ...c })), state.rng), hand: [], discard: [], exhaust: [],
    enemies: createEnemies(state, type), target: 0, log: ['The lantern opens. The cinders stir.']
  };
  state.screen = 'combat';
  startTurn();
}
export function drawCards(n) {
  const c = state.combat;
  for (let i = 0; i < n; i++) {
    if (c.hand.length >= 10) break;
    if (!c.draw.length) { c.draw = shuffle(c.discard, state.rng); c.discard = []; }
    if (!c.draw.length) break;
    c.hand.push(c.draw.pop());
  }
}
export function startTurn() {
  const c = state.combat;
  c.turn++;
  state.stats.turns++;
  c.energy = 3 + (c.turn === 1 && state.relics.includes('wick') ? 1 : 0);
  c.block = c.startBlock + (state.relics.includes('shell') ? 3 : 0) + (c.turn === 1 ? 4 : 0);
  drawCards(5 + (c.turn === 1 && state.relics.includes('glass') ? 1 : 0));
}
export function damageEnemy(enemy, amount, ignoresBlock = false) {
  if (enemy.hp <= 0) return 0;
  const n = Math.max(0, Math.floor(amount));
  const blocked = ignoresBlock ? 0 : Math.min(enemy.block, n);
  enemy.block -= blocked;
  const dealt = Math.min(enemy.hp, n - blocked);
  enemy.hp -= dealt;
  state.stats.damageDealt += dealt;
  return dealt;
}
function attackEnemy(enemy, amount) {
  const c = state.combat;
  return damageEnemy(enemy, (amount + c.strength) * (c.weak ? .75 : 1) * (enemy.vulnerable ? 1.5 : 1));
}
export function damagePlayer(amount) {
  const c = state.combat;
  const n = Math.max(0, Math.floor(amount * (c.vulnerable ? 1.5 : 1)));
  const blocked = Math.min(c.block, n);
  c.block -= blocked;
  const dealt = Math.min(state.hp, n - blocked);
  state.hp -= dealt;
  return dealt;
}
// Effects return a visual event stream; the rules never depend on animation timing.
export function playCard(uid) {
  const c = state.combat;
  const index = c.hand.findIndex(card => card.uid === uid);
  if (index < 0 || state.busy || state.paused) return null;
  const card = c.hand[index];
  const data = CARDS[card.id];
  if (c.energy < data.cost) return { error: 'Not enough lantern energy.' };
  c.energy -= data.cost;
  c.hand.splice(index, 1);
  const events = [];
  const target = c.enemies[c.target]?.hp > 0 ? c.enemies[c.target] : c.enemies.find(e => e.hp > 0);
  if (!target) return null;
  state.stats.cardsPlayed++;
  for (const eff of data.effects) {
    const value = cardValue(eff, card);
    switch (eff.type) {
      case 'damage':
        for (let i = 0; i < (card.upgraded && eff.upgradeTimes ? eff.upgradeTimes : eff.times); i++) events.push({ type: 'hit', target: target.index, value: attackEnemy(target, value) });
        break;
      case 'allDamage': for (const e of c.enemies.filter(e => e.hp > 0)) events.push({ type: 'hit', target: e.index, value: attackEnemy(e, value) }); break;
      case 'blockDamage': events.push({ type: 'hit', target: target.index, value: attackEnemy(target, Math.floor(c.block * value)) }); break;
      case 'block': c.block += value + c.dexterity; events.push({ type: 'block', value: value + c.dexterity }); break;
      case 'handBlock': { const n = value * (c.hand.length + 1) + c.dexterity; c.block += n; events.push({ type: 'block', value: n }); break; }
      case 'draw': drawCards(value); events.push({ type: 'draw', value }); break;
      case 'energy': c.energy += value; events.push({ type: 'energy', value }); break;
      case 'heal': events.push({ type: 'heal', value: heal(value) }); break;
      case 'strength': case 'dexterity': case 'startBlock': c[eff.type] += value; events.push({ type: 'power', value, label: eff.type }); break;
      case 'burn': case 'weak': case 'vulnerable': if (target.hp > 0) { target[eff.type] += value; events.push({ type: 'status', target: target.index, value, label: eff.type }); } break;
      case 'allWeak': case 'allVulnerable': { const status = eff.type === 'allWeak' ? 'weak' : 'vulnerable'; for (const e of c.enemies.filter(e => e.hp > 0)) { e[status] += value; events.push({ type: 'status', target: e.index, value, label: status }); } break; }
      case 'doubleBurn': target.burn *= 2; events.push({ type: 'status', target: target.index, value: target.burn, label: 'burn' }); break;
    }
  }
  (data.exhaust || data.kind === 'Power' ? c.exhaust : c.discard).push(card);
  c.log.push(`${data.name}${card.upgraded ? ' +' : ''} played.`);
  c.target = c.enemies[c.target].hp > 0 ? c.target : Math.max(0, c.enemies.findIndex(e => e.hp > 0));
  return { events, card };
}
export function discardHand() {
  const c = state.combat;
  c.discard.push(...c.hand); c.hand = [];
  // Player debuffs count player turns, so an enemy's new debuff survives to next turn.
  c.weak = Math.max(0, c.weak - 1); c.vulnerable = Math.max(0, c.vulnerable - 1);
}
export function enemyAction(enemy) {
  const c = state.combat;
  const events = [];
  enemy.block = 0;
  if (enemy.burn) { events.push({ type: 'burn', target: enemy.index, value: damageEnemy(enemy, enemy.burn, true) }); enemy.burn--; }
  if (enemy.hp <= 0) return events;
  const intent = enemy.intent;
  if (intent.type === 'attack') for (let i = 0; i < intent.times && state.hp > 0; i++) events.push({ type: 'playerHit', value: damagePlayer(intentDamage(enemy)), source: enemy.index });
  if (intent.type === 'defend') { enemy.block = intent.value; events.push({ type: 'enemyBlock', target: enemy.index, value: intent.value }); }
  if (intent.type === 'buff') { enemy.strength += intent.value; events.push({ type: 'status', target: enemy.index, value: intent.value, label: 'strength' }); }
  if (intent.type === 'debuff') {
    if (intent.damage) events.push({ type: 'playerHit', value: damagePlayer(intentDamage(enemy)), source: enemy.index });
    c.weak += intent.value; events.push({ type: 'playerStatus', value: intent.value, label: 'weak' });
  }
  enemy.weak = Math.max(0, enemy.weak - 1); enemy.vulnerable = Math.max(0, enemy.vulnerable - 1);
  enemy.step++; enemy.intent = enemy.pattern[enemy.step % enemy.pattern.length];
  return events;
}
export function combatOutcome() {
  if (state.hp <= 0) { state.screen = 'death'; return 'death'; }
  if (!state.combat.enemies.every(e => e.hp <= 0)) return null;
  const type = state.combat.type;
  state.stats.battles++;
  if (type === 'elite') state.stats.elites++;
  if (state.relics.includes('amber')) heal(4);
  const gold = (type === 'elite' ? 45 : type === 'boss' ? 100 : 24 + Math.floor(state.rng() * 13)) + (state.relics.includes('coin') ? 15 : 0);
  earnGold(gold);
  if (type === 'boss') { state.screen = 'victory'; return 'victory'; }
  state.reward = { gold, cards: rewardCards(state.rng, type === 'elite'), relic: type === 'elite' ? offerRelic(state) : null, taken: false };
  if (state.reward.relic) state.relics.push(state.reward.relic);
  state.screen = 'reward';
  return 'reward';
}
