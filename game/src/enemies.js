const attack = (n, times = 1) => ({ type: 'attack', value: n, times });
const defend = n => ({ type: 'defend', value: n });
const buff = n => ({ type: 'buff', value: n });
const debuff = (n, damage = 0) => ({ type: 'debuff', value: n, damage });
export const ENEMIES = {
  wretch: { name: 'Cinder Wretch', art: 'wretch', hp: 30, pattern: [attack(7), attack(5, 2), defend(8)] },
  larva: { name: 'Ash Grub', art: 'larva', hp: 23, pattern: [attack(5), debuff(1), attack(4, 2)] },
  hound: { name: 'Coaljaw Hound', art: 'hound', hp: 39, pattern: [attack(8), buff(2), attack(6, 2)] },
  acolyte: { name: 'Soot Acolyte', art: 'acolyte', hp: 34, pattern: [debuff(2, 4), attack(9), defend(10)] },
  sentinel: { name: 'Wickless Sentinel', art: 'sentinel', hp: 82, elite: true, pattern: [defend(14), attack(12), buff(3), attack(8, 2)] },
  widow: { name: 'Ember Widow', art: 'widow', hp: 76, elite: true, pattern: [attack(5, 3), debuff(2), attack(13), buff(2)] },
  boss: { name: 'The Hollow Sovereign', art: 'sovereign', hp: 185, boss: true, pattern: [attack(12), debuff(2, 6), attack(7, 3), defend(18), buff(3), attack(18)] }
};
export function createEnemies(state, type) {
  let ids;
  if (type === 'boss') ids = ['boss'];
  else if (type === 'elite') ids = [state.rng() < .5 ? 'sentinel' : 'widow'];
  else if (state.floor <= 2) ids = state.rng() < .5 ? ['wretch', 'larva'] : ['hound'];
  else if (state.floor <= 5) ids = state.rng() < .5 ? ['hound', 'larva'] : ['wretch', 'acolyte'];
  else ids = state.rng() < .5 ? ['hound', 'acolyte'] : ['larva', 'wretch', 'larva'];
  return ids.map((id, index) => {
    const data = ENEMIES[id];
    const hp = data.hp + (type === 'combat' ? Math.max(0, state.floor - 3) * 2 : 0);
    return { ...data, id, index, hp, maxHp: hp, block: 0, strength: 0, burn: 0, vulnerable: 0, weak: 0, step: 0, intent: data.pattern[0] };
  });
}
export function intentDamage(enemy) {
  const n = enemy.intent.type === 'debuff' ? enemy.intent.damage : enemy.intent.value;
  return Math.max(0, Math.floor((n + enemy.strength) * (enemy.weak ? .75 : 1)));
}
