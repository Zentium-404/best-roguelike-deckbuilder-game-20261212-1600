import { icon } from '../icons.js';
import { footer } from './shared.js';
export function titleScreen() {
  return `<main class="title-screen">
    <canvas class="scene-canvas title-canvas" data-scene="title" aria-hidden="true"></canvas>
    <div class="title-vignette"></div>
    <header class="title-top"><span>${icon('lantern')} AN EMBER STILL BURNS</span><button class="quiet-button" data-action="help">How to play ${icon('arrow')}</button></header>
    <section class="title-content">
      <div class="title-emblem">${icon('moth')}<span>✦</span></div>
      <p class="eyebrow">A LANTERN-LIT DECKBUILDING ADVENTURE</p>
      <h1>Emberveil</h1><div class="title-subtitle"><i></i>THE LAST LIGHT<i></i></div>
      <p class="title-copy">The wood has forgotten the dawn.<br>Carry your lantern into the dark.<br>Give the cinders something to fear.</p>
      <button class="primary-button new-run" data-action="new-run">${icon('lantern')} New Run ${icon('arrow')}</button>
      <label class="seed-input-label">RUN SEED <span>optional</span><input id="seed-input" maxlength="32" placeholder="Let fate decide…" autocomplete="off" spellcheck="false"></label>
      <div class="title-tags"><span>${icon('deck')} Build your deck</span><span>${icon('map')} Choose your path</span><span>${icon('flame')} Keep the light</span></div>
    </section>
    <div class="scene-caption"><span>01 / THE CINDERWOOD</span><p>Where even the shadows<br>remember how to burn.</p></div>
    ${footer('One keeper. One lantern. One more dawn.', 'HANDCRAFTED · NO TWO PILGRIMAGES ALIKE')}
  </main>`;
}
