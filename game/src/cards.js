// Declarative effects keep card rules in one place. Values are [base, upgraded].
const hit = (n, u, times = 1) => ({ type: 'damage', value: [n, u], times });
const block = (n, u) => ({ type: 'block', value: [n, u] });
const effect = (type, n, u = n) => ({ type, value: [n, u] });
export const CARDS = {
  slash: { name: 'Cinder Slash', cost: 1, rarity: 'starter', kind: 'Attack', art: 'blade', text: ['Deal 6 damage.', 'Deal 9 damage.'], effects: [hit(6, 9)] },
  guard: { name: 'Wax Guard', cost: 1, rarity: 'starter', kind: 'Skill', art: 'shield', text: ['Gain 5 block.', 'Gain 8 block.'], effects: [block(5, 8)] },
  kindle: { name: 'Kindle', cost: 1, rarity: 'starter', kind: 'Skill', art: 'lantern', text: ['Gain 4 block. Draw 1 card.', 'Gain 7 block. Draw 2 cards.'], effects: [block(4, 7), effect('draw', 1, 2)] },
  twin: { name: 'Twin Wicks', cost: 1, rarity: 'common', kind: 'Attack', art: 'blade', text: ['Deal 4 damage twice.', 'Deal 6 damage twice.'], effects: [hit(4, 6, 2)] },
  scorch: { name: 'Scorch Mark', cost: 1, rarity: 'common', kind: 'Attack', art: 'flame', text: ['Deal 5 damage. Apply 2 burn.', 'Deal 8 damage. Apply 3 burn.'], effects: [hit(5, 8), effect('burn', 2, 3)] },
  ash: { name: 'Ashfall', cost: 1, rarity: 'common', kind: 'Attack', art: 'flame', text: ['Deal 5 damage to ALL enemies.', 'Deal 8 damage to ALL enemies.'], effects: [effect('allDamage', 5, 8)] },
  fray: { name: 'Fray the Veil', cost: 1, rarity: 'common', kind: 'Attack', art: 'moth', text: ['Deal 5 damage. Apply 2 vulnerable.', 'Deal 8 damage. Apply 3 vulnerable.'], effects: [hit(5, 8), effect('vulnerable', 2, 3)] },
  soot: { name: 'Soot Offering', cost: 0, rarity: 'common', kind: 'Skill', art: 'flame', exhaust: true, text: ['Gain 1 energy. Exhaust.', 'Gain 2 energy. Exhaust.'], effects: [effect('energy', 1, 2)] },
  flutter: { name: 'Flutterstep', cost: 0, rarity: 'common', kind: 'Skill', art: 'moth', text: ['Gain 3 block. Draw 1 card.', 'Gain 5 block. Draw 1 card.'], effects: [block(3, 5), effect('draw', 1)] },
  cocoon: { name: 'Silken Cocoon', cost: 2, rarity: 'common', kind: 'Skill', art: 'shield', text: ['Gain 13 block.', 'Gain 18 block.'], effects: [block(13, 18)] },
  needle: { name: 'Wick Needle', cost: 0, rarity: 'common', kind: 'Attack', art: 'blade', text: ['Deal 3 damage.', 'Deal 5 damage.'], effects: [hit(3, 5)] },
  dusk: { name: 'Dusk Reading', cost: 1, rarity: 'common', kind: 'Skill', art: 'eye', text: ['Draw 3 cards.', 'Draw 4 cards.'], effects: [effect('draw', 3, 4)] },
  hush: { name: 'Hushwing', cost: 1, rarity: 'common', kind: 'Skill', art: 'moth', text: ['Apply 2 weak. Gain 4 block.', 'Apply 3 weak. Gain 7 block.'], effects: [effect('weak', 2, 3), block(4, 7)] },
  cleave: { name: 'Lantern Cleave', cost: 2, rarity: 'uncommon', kind: 'Attack', art: 'blade', text: ['Deal 16 damage.', 'Deal 22 damage.'], effects: [hit(16, 22)] },
  swarm: { name: 'Silver Swarm', cost: 1, rarity: 'uncommon', kind: 'Attack', art: 'moth', text: ['Deal 3 damage 3 times.', 'Deal 4 damage 4 times.'], effects: [ { ...hit(3, 4, 3), upgradeTimes: 4 } ] },
  resin: { name: 'Bitter Resin', cost: 1, rarity: 'uncommon', kind: 'Skill', art: 'vial', text: ['Apply 6 burn.', 'Apply 9 burn.'], effects: [effect('burn', 6, 9)] },
  bell: { name: 'Vesper Bell', cost: 1, rarity: 'uncommon', kind: 'Skill', art: 'bell', text: ['ALL enemies: 2 weak, 2 vulnerable.', 'ALL enemies: 3 weak, 3 vulnerable.'], effects: [effect('allWeak', 2, 3), effect('allVulnerable', 2, 3)] },
  mantle: { name: 'Moth Mantle', cost: 1, rarity: 'uncommon', kind: 'Power', art: 'moth', text: ['Gain 2 dexterity this combat.', 'Gain 3 dexterity this combat.'], effects: [effect('dexterity', 2, 3)] },
  fervor: { name: 'Keeper’s Fervor', cost: 1, rarity: 'uncommon', kind: 'Power', art: 'lantern', text: ['Gain 2 strength this combat.', 'Gain 3 strength this combat.'], effects: [effect('strength', 2, 3)] },
  shelter: { name: 'Wings of Shelter', cost: 1, rarity: 'uncommon', kind: 'Skill', art: 'shield', text: ['Gain 3 block for each card in hand.', 'Gain 4 block for each card in hand.'], effects: [effect('handBlock', 3, 4)] },
  consume: { name: 'Feed the Flame', cost: 0, rarity: 'uncommon', kind: 'Skill', art: 'lantern', exhaust: true, text: ['Draw 2 cards. Gain 1 energy. Exhaust.', 'Draw 3 cards. Gain 1 energy. Exhaust.'], effects: [effect('draw', 2, 3), effect('energy', 1)] },
  thorn: { name: 'Cinderthorn', cost: 1, rarity: 'uncommon', kind: 'Attack', art: 'blade', text: ['Deal 7 damage. Gain 7 block.', 'Deal 10 damage. Gain 10 block.'], effects: [hit(7, 10), block(7, 10)] },
  pyre: { name: 'Funeral Pyre', cost: 2, rarity: 'rare', kind: 'Attack', art: 'flame', exhaust: true, text: ['Deal 22 damage to ALL. Exhaust.', 'Deal 30 damage to ALL. Exhaust.'], effects: [effect('allDamage', 22, 30)] },
  sunrise: { name: 'Borrowed Dawn', cost: 0, rarity: 'rare', kind: 'Skill', art: 'lantern', exhaust: true, text: ['Gain 2 energy. Draw 2. Exhaust.', 'Gain 3 energy. Draw 3. Exhaust.'], effects: [effect('energy', 2, 3), effect('draw', 2, 3)] },
  heart: { name: 'Heart of Wax', cost: 2, rarity: 'rare', kind: 'Power', art: 'shield', text: ['Gain 6 block at each turn’s start.', 'Gain 9 block at each turn’s start.'], effects: [effect('startBlock', 6, 9)] },
  immolate: { name: 'Whitefire', cost: 2, rarity: 'rare', kind: 'Attack', art: 'flame', text: ['Deal 12 damage. Double target’s burn.', 'Deal 18 damage. Double target’s burn.'], effects: [hit(12, 18), effect('doubleBurn', 1)] },
  mercy: { name: 'A Small Mercy', cost: 1, rarity: 'rare', kind: 'Skill', art: 'vial', exhaust: true, text: ['Heal 8 HP. Gain 8 block. Exhaust.', 'Heal 12 HP. Gain 12 block. Exhaust.'], effects: [effect('heal', 8, 12), block(8, 12)] },
  eclipse: { name: 'Lantern Eclipse', cost: 2, rarity: 'rare', kind: 'Attack', art: 'eye', text: ['Deal damage equal to your block.', 'Deal damage equal to 1.5× your block.'], effects: [effect('blockDamage', 1, 1.5)] }
};
export const cardValue = (effect, card) => effect.value[card.upgraded ? 1 : 0];
export const cardName = card => CARDS[card.id].name + (card.upgraded ? ' +' : '');
export const cardText = card => CARDS[card.id].text[card.upgraded ? 1 : 0];
export const needsTarget = card => CARDS[card.id].effects.some(e => ['damage', 'blockDamage', 'burn', 'weak', 'vulnerable', 'doubleBurn'].includes(e.type));
export function rewardCards(rng, elite = false) {
  const available = Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'starter');
  const result = [];
  while (result.length < 3) {
    const roll = rng();
    const rarity = roll < (elite ? .25 : .12) ? 'rare' : roll < .58 ? 'uncommon' : 'common';
    const pool = available.filter(id => CARDS[id].rarity === rarity && !result.includes(id));
    result.push(pool[Math.floor(rng() * pool.length)]);
  }
  return result;
}
