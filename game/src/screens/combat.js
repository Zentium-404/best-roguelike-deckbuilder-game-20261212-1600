import { state } from '../state.js';
import { icon } from '../icons.js';
import { intentDamage } from '../enemies.js';
import { cardHTML, footer } from './shared.js';
import { CARDS } from '../cards.js';

export function statusHTML(subject) {
  return ['block', 'strength', 'dexterity', 'burn', 'weak', 'vulnerable', 'startBlock'].filter(k => subject[k] > 0).map(k => `<span class="status-pill ${k}" title="${({block:'Block absorbs damage. Expires at the start of your next turn.',strength:'Strength adds damage to every attack hit.',dexterity:'Dexterity adds block to block cards.',burn:'Burn bypasses block at the start of the enemy’s action, then decreases by 1.',weak:'Weak reduces attack damage by 25%. Decreases each turn.',vulnerable:'Vulnerable increases damage received by 50%. Decreases each turn.',startBlock:'Gain this much block at the start of each turn.'})[k]}">${icon(k === 'burn' ? 'flame' : k === 'block' || k === 'dexterity' || k === 'startBlock' ? 'shield' : k)}${subject[k]}</span>`).join('');
}
function intentHTML(enemy) {
  const i = enemy.intent, damage = intentDamage(enemy);
  const glyph = { attack: 'blade', defend: 'shield', buff: 'strength', debuff: 'weak' }[i.type];
  const label = i.type === 'attack' ? `ATTACK${i.times > 1 ? ' × ' + i.times : ''}` : i.type === 'defend' ? 'DEFEND' : i.type === 'buff' ? 'STRENGTH' : 'WEAKEN';
  const description = i.type === 'attack' ? `Will attack for ${damage} damage ${i.times} time${i.times > 1 ? 's' : ''}.` : i.type === 'defend' ? `Will gain ${i.value} block.` : i.type === 'buff' ? `Will gain ${i.value} strength.` : `Will apply ${i.value} weak${i.damage ? ` and attack for ${damage} damage` : ''}.`;
  return `<div class="intent ${i.type}" title="${description}"><div class="intent-number">${icon(glyph)}<strong>${i.type === 'attack' ? damage : i.value}</strong>${i.type === 'attack' && i.times > 1 ? `<span>×${i.times}</span>` : ''}${i.type === 'debuff' && i.damage ? `<span>+ ${damage}${icon('blade')}</span>` : ''}</div><span class="intent-label">${label}</span></div>`;
}
export function enemyHTML(enemy) {
  const dead = enemy.hp <= 0;
  return `<button class="enemy ${dead ? 'dead' : ''} ${state.combat.target === enemy.index && !dead ? 'selected' : ''} ${enemy.boss ? 'boss-enemy' : ''}" data-enemy="${enemy.index}" data-action="target" data-index="${enemy.index}" ${dead ? 'disabled' : ''} aria-label="Target ${enemy.name}, ${enemy.hp} health">
    ${dead ? '<div class="intent defeated"><span>EXTINGUISHED</span></div>' : intentHTML(enemy)}
    <div class="character-wrap"><canvas data-character="${enemy.art}" aria-hidden="true"></canvas><div class="target-ring"></div><span class="target-caption">${icon('eye')} TARGETED</span></div>
    <div class="enemy-label">${enemy.elite || enemy.boss ? icon(enemy.boss ? 'crown' : 'skull') : ''}<span>${enemy.name}</span></div>
    <div class="hp-bar enemy-hp"><i style="width:${Math.max(0, enemy.hp) / enemy.maxHp * 100}%"></i><span>${enemy.hp} / ${enemy.maxHp}</span></div>
    <div class="statuses">${statusHTML(enemy)}</div>
  </button>`;
}
export function handHTML() {
  const c = state.combat;
  return c.hand.map((card, index) => {
    const midpoint = (c.hand.length - 1) / 2, d = index - midpoint;
    return cardHTML(card, { action: 'play', index, rotation: d * Math.min(2.6, 15 / c.hand.length), lift: Math.abs(d) * 5, key: index < 9 ? index + 1 : '', disabled: c.energy < CARDS[card.id].cost || state.busy });
  }).join('') || '<p class="empty-hand">Your hand is empty.<br><small>End your turn to draw five new cards.</small></p>';
}
export function combatScreen() {
  const c = state.combat;
  return `<main class="combat-screen">
    <div class="battle-title"><div><span class="eyebrow">${c.type === 'boss' ? 'THE LAST THRESHOLD' : c.type === 'elite' ? 'A FORMIDABLE PRESENCE' : 'THE CINDERWOOD · ENCOUNTER ' + state.floor}</span><h1>${c.type === 'boss' ? 'A crown of cold ashes' : c.type === 'elite' ? 'Something stirs in the embers' : 'Into the cinderwood'}</h1></div><div class="turn-label"><span class="turn-dot"></span>TURN <strong>${c.turn}</strong><span class="turn-phase">${state.busy ? 'THE CINDERS STIR' : 'YOUR TURN'}</span></div></div>
    <section class="battle-stage" aria-label="Combat battlefield"><canvas class="scene-canvas" data-scene="combat" aria-hidden="true"></canvas><div class="stage-fade"></div>
      <div class="stage-location">${icon('map')} THE OLD CAUSEWAY<span>✦</span></div>
      <div class="combatants">
        <div class="keeper"><div class="keeper-top"><span class="eyebrow">THE MOTHKEEPER</span><span class="keeper-role">Bearer of the last light</span></div><div class="character-wrap"><canvas data-character="keeper" aria-hidden="true"></canvas></div><div class="player-name">${icon('moth')} The Mothkeeper</div><div class="hp-bar player-hp"><i style="width:${state.hp / state.maxHp * 100}%"></i><span>${icon('heart')} ${state.hp} / ${state.maxHp}</span></div><div class="statuses player-statuses">${statusHTML(c)}</div></div>
        <div class="versus"><i></i><span>✦</span><i></i></div>
        <div class="enemies ${c.enemies.length === 3 ? 'three-enemies' : ''}">${c.enemies.map(enemyHTML).join('')}</div>
      </div>
      <div class="battle-note"><span>“The dark is only a place the light has yet to reach.”</span><span class="target-hint" role="status" aria-live="polite">SELECT A CARD · CHOOSE AN ENEMY</span></div>
    </section>
    <section class="hand-zone" aria-label="Your hand">
      <div class="energy-column"><div class="energy-orb" title="Energy replenishes to 3 each turn"><span class="orb-spark">✦</span><strong>${c.energy}</strong><small>/ 3</small></div><span class="tiny-label">ENERGY</span><span class="block-summary">${icon('shield')} <strong>${c.block}</strong> BLOCK</span></div>
      <button class="pile draw-pile" data-action="pile" data-pile="draw" aria-label="View draw pile"><div class="pile-card">${icon('moth')}</div><strong>${c.draw.length}</strong><span>DRAW PILE</span></button>
      <div class="hand">${handHTML()}</div>
      <div class="end-column"><button class="end-turn" data-action="end-turn" ${state.busy ? 'disabled' : ''}><span>${state.busy ? 'Resolving…' : 'End Turn'}</span>${icon('arrow')}<kbd>E</kbd></button><span class="end-hint">Discard your hand.<br>Let the cinders act.</span><button class="discard-count" data-action="pile" data-pile="discard">${icon('deck')} ${c.discard.length} <span>DISCARD</span></button><button class="exhaust-count" data-action="pile" data-pile="exhaust">${c.exhaust.length} EXHAUSTED</button></div>
    </section>
    ${footer('Click / 1–9 select &nbsp; · &nbsp; Enemy click plays &nbsp; · &nbsp; E end turn', 'BLOCK FADES EACH TURN · BURN BYPASSES BLOCK')}
  </main>`;
}
