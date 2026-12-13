import { state, newRun, clearRun, makeCard, heal, earnGold, finishRoom } from './state.js';
import { beginCombat, playCard, discardHand, enemyAction, startTurn, combatOutcome } from './combat.js';
import { CARDS, cardName, rewardCards, needsTarget } from './cards.js';
import { availableNodes } from './map.js';
import { RELICS, offerRelic } from './relics.js';
import { icon } from './icons.js';
import { paintArt } from './art.js';
import { showEvents, wait, toast, setPaused, sound } from './fx.js';
import { header, cardHTML, escapeHTML } from './screens/shared.js';
import { titleScreen } from './screens/title.js';
import { combatScreen, enemyHTML, handHTML, statusHTML } from './screens/combat.js';
import { mapScreen } from './screens/map.js';
import { rewardScreen, restScreen, treasureScreen, shopScreen, endingScreen } from './screens/rooms.js';

const app = document.getElementById('app'), overlay = document.getElementById('overlay');
let selectionMode = null;
let selectedCard = null;
function selectCard(uid = null) {
  selectedCard = uid;
  document.querySelector('.combat-screen')?.classList.toggle('choosing-target', uid !== null);
  document.querySelectorAll('.hand .card').forEach(el => {
    const selected = Number(el.dataset.uid) === uid;
    el.classList.toggle('selected-card', selected); el.setAttribute('aria-pressed', String(selected));
  });
  const hint = document.querySelector('.target-hint');
  if (hint) hint.textContent = uid !== null ? 'CHOOSE A TARGET · CLICK AN ENEMY · ESC TO CANCEL' : 'SELECT A CARD · CHOOSE AN ENEMY';
}
function activateCard(uid) {
  if (state?.screen !== 'combat' || state.busy || state.paused || overlay.classList.contains('open')) return;
  const card = state.combat.hand.find(c => c.uid === Number(uid));
  if (!card) return;
  if (state.combat.energy < CARDS[card.id].cost) { toast('Not enough lantern energy.'); return; }
  if (needsTarget(card)) selectCard(selectedCard === card.uid ? null : card.uid);
  else return play(card.uid);
}
function render() {
  selectedCard = null;
  closeModal();
  const screens = { map: mapScreen, combat: combatScreen, reward: rewardScreen, rest: restScreen, treasure: treasureScreen, shop: shopScreen, death: () => endingScreen(false), victory: () => endingScreen(true) };
  app.innerHTML = state ? header() + screens[state.screen]() : titleScreen();
  app.dataset.screen = state?.screen || 'title';
  paintArt(app);
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function updateCombat() {
  if (state.screen !== 'combat') return;
  document.querySelector('.topbar').outerHTML = header().split('<div class="relic-bar">')[0];
  const c = state.combat;
  document.querySelector('.hand').innerHTML = handHTML();
  document.querySelector('.enemies').innerHTML = c.enemies.map(enemyHTML).join('');
  document.querySelector('.energy-orb strong').textContent = c.energy;
  document.querySelector('.block-summary strong').textContent = c.block;
  document.querySelector('.player-hp i').style.width = `${state.hp / state.maxHp * 100}%`;
  document.querySelector('.player-hp span').innerHTML = `${icon('heart')} ${state.hp} / ${state.maxHp}`;
  document.querySelector('.player-statuses').innerHTML = statusHTML(c);
  document.querySelector('.draw-pile strong').textContent = c.draw.length;
  document.querySelector('.discard-count').innerHTML = `${icon('deck')} ${c.discard.length} <span>DISCARD</span>`;
  document.querySelector('.exhaust-count').textContent = `${c.exhaust.length} EXHAUSTED`;
  document.querySelector('.turn-label strong').textContent = c.turn;
  document.querySelector('.turn-phase').textContent = state.busy ? 'THE CINDERS STIR' : 'YOUR TURN';
  const end = document.querySelector('.end-turn'); end.disabled = state.busy;
  end.querySelector('span').textContent = state.busy ? 'Resolving…' : 'End Turn';
  paintArt(document.querySelector('.hand')); paintArt(document.querySelector('.enemies'));
}
function closeModal() { overlay.innerHTML = ''; overlay.classList.remove('open'); selectionMode = null; }
function modal(title, body, subtitle = '') {
  overlay.classList.add('open');
  overlay.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-label="${escapeHTML(title)}"><button class="modal-close icon-button" data-action="close-modal" aria-label="Close">${icon('close')}</button><span class="eyebrow">THE MOTHKEEPER’S JOURNAL</span><h2>${title}</h2>${subtitle ? `<p class="modal-subtitle">${subtitle}</p>` : ''}${body}</section>`;
  paintArt(overlay); overlay.querySelector('button')?.focus();
}
function showDeck(mode = 'view', pile = null) {
  const cards = pile ? state.combat[pile] : state.deck;
  const title = mode === 'upgrade' ? 'Refine a card' : mode === 'remove' ? 'Leave a burden behind' : pile ? `${pile[0].toUpperCase() + pile.slice(1)} pile · ${cards.length}` : `Your deck · ${cards.length} cards`;
  const subtitle = mode === 'upgrade' ? 'Choose one card. Its upgrade lasts for the rest of this run.' : mode === 'remove' ? 'Choose one card to permanently remove for 45 gold.' : pile === 'draw' ? 'Cards shown in collection order. Draw order stays hidden.' : 'Every card is a little piece of the light you carry.';
  const sorted = [...cards].sort((a, b) => a.id.localeCompare(b.id) || Number(a.upgraded) - Number(b.upgraded));
  modal(title, `<div class="deck-grid">${sorted.filter(c => mode !== 'upgrade' || !c.upgraded).map(c => cardHTML(c, { action: mode === 'view' ? 'inspect-card' : 'select-card' })).join('') || '<p>This pile is empty.</p>'}</div>`, subtitle);
  selectionMode = mode;
}
function help() {
  selectCard();
  modal('Keep the light', `<div class="help-grid"><article>${icon('lantern')}<h3>A turn of lanternlight</h3><p>Each turn: <b>3 energy</b>, <b>5 cards</b>. Click a card, then an enemy to resolve targeted effects. Other cards play immediately. Click again or press <b>Escape</b> to cancel. The gem shows energy cost.</p></article><article>${icon('eye')}<h3>Read the cinders</h3><p>Badges show the <b>next intent</b>. “7 × 2” means two attacks. Build block before ending your turn.</p></article><article>${icon('shield')}<h3>Know your craft</h3><p><b>Block</b> absorbs damage and clears next turn. <b>Burn</b> bypasses block, then loses 1 stack. <b>Weak</b> lowers attacks 25%; <b>Vulnerable</b> increases damage 50%.</p></article><article>${icon('map')}<h3>A one-way pilgrimage</h3><p>Choose connected rooms through <b>10 floors</b>. Win cards and gold; find relics, rest, refine, or shop. Defeat the Hollow Sovereign. Death ends the run.</p></article><article>${icon('deck')}<h3>Hands & keepsakes</h3><p>End turn discards your hand. Empty draw piles shuffle the discard. <b>Exhaust</b> and <b>Power</b> cards leave this combat. Hover or focus relics for their rules.</p></article><article><span class="help-keys"><kbd>1–9</kbd><kbd>E</kbd></span><h3>At your fingertips</h3><p><b>1–9</b> activates a card just like clicking it. Click an enemy to resolve a selected card. <b>E</b> ends the turn. <b>Escape</b> cancels selection or closes journals. Hidden tabs pause. The same seed and choices reproduce a run.</p></article></div>`);
}
function enterNode(id) {
  if (state.busy || !availableNodes(state).includes(id)) return;
  const node = state.map.flat().find(n => n.id === id);
  state.currentNode = node; node.visited = true; state.floor = node.floor + 1;
  if (['combat', 'elite', 'boss'].includes(node.type)) beginCombat(node.type);
  else {
    state.screen = node.type;
    if (node.type === 'treasure') state.room = { relic: offerRelic(state) };
    if (node.type === 'shop') state.room = { cards: rewardCards(state.rng, true).map(id => ({ id, price: { common: 45, uncommon: 65, rare: 90 }[CARDS[id].rarity], sold: false })), relic: offerRelic(state), relicSold: false, removed: false };
  }
  sound('card'); render();
}
async function play(uid) {
  if (state?.screen !== 'combat' || state.busy || state.paused || overlay.classList.contains('open')) return;
  const result = playCard(Number(uid));
  if (!result) return;
  if (result.error) { toast(result.error); return; }
  selectCard();
  state.busy = true;
  const el = document.querySelector(`.hand [data-uid="${uid}"]`); el?.classList.add('playing');
  document.querySelector('.end-turn').disabled = true;
  sound('card');
  await wait(130); await showEvents(result.events); await wait(80);
  const outcome = combatOutcome(); state.busy = false;
  if (outcome) render(); else updateCombat();
}
async function endTurn() {
  if (state?.screen !== 'combat' || state.busy || state.paused || overlay.classList.contains('open')) return;
  selectCard(); state.busy = true; discardHand(); updateCombat();
  toast('The cinders stir…'); await wait(300);
  for (const enemy of state.combat.enemies) {
    if (enemy.hp <= 0) continue;
    const el = document.querySelector(`[data-enemy="${enemy.index}"]`); el?.classList.add('acting');
    await wait(180);
    await showEvents(enemyAction(enemy));
    const outcome = combatOutcome();
    if (outcome) { state.busy = false; render(); return; }
    updateCombat(); await wait(180);
  }
  startTurn(); state.busy = false; updateCombat(); sound('card'); toast(`Turn ${state.combat.turn} · Your lantern burns anew.`);
}
function buyCard(button) {
  const index = button.dataset.index === undefined ? Number(button.style.getPropertyValue('--order')) : Number(button.dataset.index);
  const item = state.room.cards[index];
  if (!item || item.sold || state.gold < item.price) { toast('Not enough gold for this wares.'); return; }
  state.gold -= item.price; item.sold = true; state.deck.push(makeCard(item.id)); sound('card'); render(); toast(`${CARDS[item.id].name} added to your deck.`);
}
document.addEventListener('click', async e => {
  const button = e.target.closest('[data-action]');
  if (!button || button.disabled) return;
  const action = button.dataset.action;
  if (state?.busy && !['help', 'deck', 'close-modal', 'pile', 'inspect-card'].includes(action)) return;
  switch (action) {
    case 'new-run': newRun(document.getElementById('seed-input')?.value); render(); break;
    case 'restart': newRun(); render(); break;
    case 'replay': newRun(state.seed); render(); break;
    case 'help': help(); break;
    case 'deck': showDeck(); break;
    case 'pile': showDeck('view', button.dataset.pile); break;
    case 'close-modal': closeModal(); break;
    case 'menu': modal('A keeper’s pause', '<p class="menu-copy">The lantern is still yours to carry.</p><div class="menu-buttons"><button class="primary-button" data-action="close-modal">Continue the pilgrimage</button><button class="secondary-button" data-action="confirm-abandon">Abandon this run</button></div>'); break;
    case 'confirm-abandon': modal('Set down the lantern?', '<p class="menu-copy">This pilgrimage will end. Your deck, gold, and keepsakes will be lost.</p><div class="menu-buttons"><button class="secondary-button" data-action="close-modal">Keep the light</button><button class="primary-button" data-action="abandon">Return to title</button></div>'); break;
    case 'abandon': clearRun(); render(); break;
    case 'node': enterNode(button.dataset.node); break;
    case 'target':
      if (state?.screen !== 'combat' || state.paused || overlay.classList.contains('open')) break;
      state.combat.target = Number(button.dataset.index);
      document.querySelectorAll('.enemy').forEach(el => el.classList.toggle('selected', Number(el.dataset.enemy) === state.combat.target));
      if (selectedCard !== null) await play(selectedCard);
      break;
    case 'play': await activateCard(button.dataset.uid); break;
    case 'end-turn': await endTurn(); break;
    case 'reward-card': if (state.screen === 'reward') { state.deck.push(makeCard(button.dataset.id)); toast(`${CARDS[button.dataset.id].name} joins your deck.`); finishRoom(); render(); } break;
    case 'skip-reward': finishRoom(); render(); break;
    case 'rest-heal': { const n = heal(Math.floor(state.maxHp * .3) + (state.relics.includes('kettle') ? 12 : 0)); finishRoom(); render(); toast(`Restored ${n} HP. The road awaits.`); break; }
    case 'rest-upgrade': showDeck('upgrade'); break;
    case 'remove-card': if (!state.room.removed && state.gold >= 45 && state.deck.length > 1) showDeck('remove'); break;
    case 'select-card': {
      const card = state.deck.find(c => c.uid === Number(button.dataset.uid));
      if (!card) break;
      if (selectionMode === 'upgrade' && state.screen === 'rest' && !card.upgraded) { card.upgraded = true; toast(`${cardName(card)} refined.`); finishRoom(); render(); }
      else if (selectionMode === 'remove' && state.screen === 'shop' && !state.room.removed && state.gold >= 45 && state.deck.length > 1) { state.deck = state.deck.filter(c => c.uid !== card.uid); state.gold -= 45; state.room.removed = true; render(); toast(`${cardName(card)} left behind.`); }
      break;
    }
    case 'inspect-card': if (button.classList.contains('card')) { button.classList.toggle('inspect-selected'); } break;
    case 'take-treasure': if (state.room.relic) { state.relics.push(state.room.relic); toast(`${RELICS[state.room.relic].name} acquired.`); } else earnGold(50); finishRoom(); render(); break;
    case 'buy-card': buyCard(button); break;
    case 'buy-relic': if (state.room.relic && !state.room.relicSold && state.gold >= 95) { state.gold -= 95; state.relics.push(state.room.relic); state.room.relicSold = true; render(); toast('A new keepsake warms your hands.'); } break;
    case 'leave-room': finishRoom(); render(); break;
  }
});
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); selectCard(); return; }
  if (e.key === 'Tab' && overlay.classList.contains('open')) {
    const buttons = [...overlay.querySelectorAll('button:not(:disabled), [tabindex="0"]')];
    const first = buttons[0], last = buttons.at(-1);
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
  }
  if (e.repeat || e.target.matches('input,textarea') || overlay.classList.contains('open') || state?.screen !== 'combat') return;
  if (e.key.toLowerCase() === 'e') { e.preventDefault(); endTurn(); }
  if (/^[1-9]$/.test(e.key)) { e.preventDefault(); const card = state.combat.hand[Number(e.key) - 1]; if (card) activateCard(card.uid); }
});
document.addEventListener('visibilitychange', () => {
  if (state) state.paused = document.hidden;
  setPaused(document.hidden); document.getElementById('pause').hidden = !document.hidden;
  document.body.classList.toggle('paused', document.hidden);
});
render();
