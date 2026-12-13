export const ROOM_TYPES = {
  combat: { name: 'Cinder encounter', icon: 'blade', label: 'Battle' },
  elite: { name: 'A formidable presence', icon: 'skull', label: 'Elite' },
  rest: { name: 'A quiet lantern', icon: 'camp', label: 'Rest' },
  shop: { name: 'The wandering peddler', icon: 'coin', label: 'Shop' },
  treasure: { name: 'Forgotten reliquary', icon: 'chest', label: 'Treasure' },
  boss: { name: 'The Hollow Sovereign', icon: 'crown', label: 'Boss' }
};
export function createMap(rng) {
  const plans = [
    ['combat', 'combat', 'combat'],
    ['combat', 'treasure', 'combat'],
    ['rest', 'combat', 'shop'],
    ['elite', 'combat', 'elite'],
    ['shop', 'rest', 'treasure'],
    ['combat', 'elite', 'combat'],
    ['treasure', 'combat', 'shop'],
    ['combat', 'elite', 'combat'],
    ['rest', 'rest', 'rest'],
    ['boss']
  ];
  return plans.map((types, floor) => types.map((type, lane) => ({
    id: `${floor}-${lane}`, floor, lane, type, visited: false,
    offset: (rng() - .5) * 12,
    next: floor === 9 ? [] : floor === 8 ? ['9-0'] : [lane - 1, lane, lane + 1].filter(n => n >= 0 && n < 3).map(n => `${floor + 1}-${n}`)
  })));
}
export function availableNodes(state) {
  if (!state.currentNode) return state.map[0].map(n => n.id);
  return state.currentNode.next;
}
