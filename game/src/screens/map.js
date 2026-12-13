import { state } from '../state.js';
import { ROOM_TYPES, availableNodes } from '../map.js';
import { icon } from '../icons.js';
import { footer } from './shared.js';

export function mapScreen() {
  const available = availableNodes(state);
  const position = n => ({ x: n.floor === 9 ? 390 : 180 + n.lane * 210 + n.offset, y: 700 - n.floor * 67 });
  const edges = state.map.flat().flatMap(n => n.next.map(id => {
    const to = state.map.flat().find(node => node.id === id), a = position(n), b = position(to);
    const traveled = n.visited && to.visited;
    return `<path class="map-edge ${traveled ? 'traveled' : ''} ${n.id === state.currentNode?.id ? 'next-edge' : ''}" d="M${a.x} ${a.y} C${a.x} ${a.y - 30},${b.x} ${b.y + 30},${b.x} ${b.y}"/>`;
  })).join('');
  return `<main class="map-screen"><div class="map-sidebar"><span class="eyebrow">YOUR PILGRIMAGE</span><h1>The<br>Cinderwood</h1><p>Follow the lanterns.<br>Find a way through the ash.</p><div class="map-act">I<span>ONE WOOD. TEN THRESHOLDS.</span></div><div class="map-progress"><span>JOURNEY</span><strong>${state.floor}<small> / 10</small></strong><div><i style="width:${state.floor * 10}%"></i></div></div><div class="map-legend">${Object.entries(ROOM_TYPES).map(([id, type]) => `<div>${icon(type.icon, id)}<span>${type.label}</span>${id === 'elite' ? '<small>relic reward</small>' : ''}</div>`).join('')}</div><div class="map-tip">${icon('lantern')}<p>${state.floor === 0 ? 'Your first step is yours to choose. Select a glowing encounter.' : state.floor === 9 ? 'Gather your courage. The Sovereign waits beyond the last light.' : 'Only connected paths may be taken. Choose your next threshold.'}</p></div></div>
    <div class="map-board"><div class="map-board-heading"><span>THE HOLLOW SOVEREIGN</span>${icon('crown')}<small>THE END OF THE OLD ROAD</small></div><div class="map-paper"><svg class="map-connections" viewBox="0 0 780 770" preserveAspectRatio="none" aria-hidden="true">${edges}${state.map.map((row, i) => `<text x="38" y="${position(row[0]).y + 4}" class="floor-number">${String(i + 1).padStart(2, '0')}</text>`).join('')}</svg>${state.map.flat().map(n => {
      const p = position(n), t = ROOM_TYPES[n.type], active = available.includes(n.id);
      return `<button class="map-node ${n.type} ${active ? 'available' : ''} ${n.visited ? 'visited' : ''} ${state.currentNode?.id === n.id ? 'current' : ''}" style="left:${p.x / 780 * 100}%;top:${p.y / 770 * 100}%" data-action="node" data-node="${n.id}" ${!active ? 'disabled' : ''} aria-label="Floor ${n.floor + 1}: ${t.name}${active ? ', available' : n.visited ? ', visited' : ''}">${icon(n.visited && state.currentNode?.id !== n.id ? 'check' : t.icon)}<span class="node-name">${t.label}</span></button>`;
    }).join('')}<div class="map-start">${icon('moth')}<span>THE FIRST LIGHT</span></div></div></div>${footer('Every path has a price. Every flame, a purpose.', 'SELECT A GLOWING NODE TO CONTINUE')}</main>`;
}
