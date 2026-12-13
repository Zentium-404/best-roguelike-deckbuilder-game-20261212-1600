import { state } from '../state.js';
import { CARDS, cardName, cardText } from '../cards.js';
import { RELICS } from '../relics.js';
import { icon } from '../icons.js';

export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function cardHTML(card, options = {}) {
  const data = CARDS[card.id];
  const action = options.action || 'play';
  return `<button class="card ${data.kind.toLowerCase()} ${card.upgraded ? 'upgraded' : ''} ${options.disabled ? 'unplayable' : ''}" data-action="${action}" data-uid="${card.uid || ''}" data-id="${card.id}" style="--rotation:${options.rotation || 0}deg;--lift:${options.lift || 0}px;--order:${options.index || 0}" ${options.disabled ? 'aria-disabled="true"' : ''} aria-label="${escapeHTML(cardName(card))}. Cost ${data.cost}. ${escapeHTML(cardText(card))}">
    <div class="card-heading"><span class="cost-gem">${data.cost}</span><span class="card-name">${cardName(card)}</span></div>
    <div class="card-art"><canvas data-card-art="${data.art}" data-kind="${data.kind}" aria-hidden="true"></canvas><span class="art-corner">✦</span></div>
    <div class="card-type">${data.kind}<span>◆</span>${data.rarity === 'starter' ? 'Basic' : data.rarity}</div>
    <div class="card-description">${cardText(card).replace(/(\d+(?:\.\d+)?|ALL)/g, '<strong>$1</strong>')}</div>
    <div class="card-footer"><span>${card.upgraded ? 'REFINED' : 'EMBERVEIL'}</span>${options.key ? `<kbd>${options.key}</kbd>` : '<span>✧</span>'}</div>
    ${options.price ? `<span class="card-price">${icon('coin')} ${options.price}</span>` : ''}
  </button>`;
}
export function relicHTML(id, large = false) {
  const r = RELICS[id];
  return `<div class="relic ${large ? 'large-relic' : ''}" tabindex="0" aria-label="${r.name}: ${r.text}"><div class="relic-medallion">${icon(r.icon)}</div>${large ? `<h3>${r.name}</h3><p>${r.text}</p><em>“${r.flavor}”</em>` : `<div class="tooltip"><b>${r.name}</b><p>${r.text}</p><em>${r.flavor}</em></div>`}</div>`;
}
export function header() {
  return `<header class="topbar">
    <button class="wordmark" data-action="menu" aria-label="Run menu">${icon('moth')}<span>EMBERVEIL<small>THE LAST LIGHT</small></span></button>
    <div class="player-resources">
      <div class="resource health" title="Your health. Death ends this run.">${icon('heart')}<strong>${state.hp}<span> / ${state.maxHp}</span></strong><div class="mini-hp"><i style="width:${state.hp / state.maxHp * 100}%"></i></div></div>
      <div class="resource gold" title="Gold for the wandering peddler">${icon('coin')}<strong>${state.gold}</strong></div>
      <div class="resource floor-resource">${icon('map')}<span>FLOOR <strong>${state.floor}</strong><small> / 10</small></span></div>
    </div>
    <div class="topbar-right"><span class="act-label">I · THE CINDERWOOD</span><button class="icon-button" data-action="deck" aria-label="View deck (${state.deck.length} cards)">${icon('deck')}<span>${state.deck.length}</span></button><button class="icon-button" data-action="help" aria-label="Rules and keyboard shortcuts">?</button></div>
  </header>
  <div class="relic-bar"><span class="tiny-label">KEEPSAKES</span>${state.relics.map(id => relicHTML(id)).join('')}<span class="relic-bar-line"></span><span class="seed-label">SEED ${escapeHTML(state.seed)}</span></div>`;
}
export function footer(left = 'A little light goes a long way.', right = 'AN ORIGINAL ROGUELIKE DECKBUILDER') {
  return `<footer class="page-footer"><span>✦ &nbsp; ${left}</span><span>${right}</span></footer>`;
}
export function pageHeading(kicker, title, subtitle) {
  return `<div class="page-heading"><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${subtitle}</p><div class="heading-ornament"><i></i>✦<i></i></div></div>`;
}
