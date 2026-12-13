export const RELICS = {
  lantern: { name: 'The Last Lantern', icon: 'lantern', text: 'At the start of each combat, gain 4 block.', flavor: 'A small light. An unreasonable hope.' },
  amber: { name: 'Amber Heart', icon: 'heart', text: 'After combat, heal 4 HP.', flavor: 'Something ancient still beats inside.' },
  spool: { name: 'Silken Spool', icon: 'spool', text: 'Start each combat with 1 dexterity. Block cards grant +1 block.', flavor: 'Thread spun beneath a moonless sky.' },
  fang: { name: 'Charred Fang', icon: 'fang', text: 'Start each combat with 1 strength. Attacks deal +1 damage per hit.', flavor: 'Its owner never saw the morning.' },
  glass: { name: 'Looking Glass', icon: 'eye', text: 'Draw 1 additional card on your first turn.', flavor: 'The reflection moves a moment early.' },
  coin: { name: 'Pilgrim’s Penny', icon: 'coin', text: 'Gain 15 additional gold after combat.', flavor: 'A fare for a river no longer flowing.' },
  wick: { name: 'Everlasting Wick', icon: 'lantern', text: 'Gain 1 additional energy on your first turn.', flavor: 'Cut it, and it only burns brighter.' },
  kettle: { name: 'Copper Kettle', icon: 'vial', text: 'Rest sites heal 12 additional HP.', flavor: 'Even in the dark, someone makes tea.' },
  shell: { name: 'Hollow Carapace', icon: 'shield', text: 'Gain 3 block at the start of every turn.', flavor: 'What remains can still protect.' }
};
export function offerRelic(state) {
  const pool = Object.keys(RELICS).filter(id => !state.relics.includes(id));
  return pool.length ? pool[Math.floor(state.rng() * pool.length)] : null;
}
