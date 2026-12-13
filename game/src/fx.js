const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = document.hidden;
let audio;
export function setPaused(value) { paused = value; }
export async function wait(ms) {
  // Pause simulation delays as well as visuals when the document is hidden.
  let elapsed = 0, last = performance.now();
  return new Promise(resolve => {
    function frame(now) {
      const dt = Math.min(now - last, 50); last = now;
      if (!paused) elapsed += dt;
      if (elapsed >= (reduced.matches ? Math.min(ms, 70) : ms)) resolve();
      else requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
}
export function sound(type) {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const oscillator = audio.createOscillator(), gain = audio.createGain();
    oscillator.connect(gain); gain.connect(audio.destination);
    const now = audio.currentTime;
    oscillator.type = type === 'hit' ? 'triangle' : 'sine';
    oscillator.frequency.setValueAtTime(type === 'hit' ? 180 : type === 'block' ? 430 : 610, now);
    oscillator.frequency.exponentialRampToValueAtTime(type === 'hit' ? 55 : 240, now + .13);
    gain.gain.setValueAtTime(.035, now); gain.gain.exponentialRampToValueAtTime(.001, now + .18);
    oscillator.start(now); oscillator.stop(now + .2);
  } catch { /* Audio is optional when a browser does not expose Web Audio. */ }
}
export function toast(message) {
  const el = document.getElementById('toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 2700);
}
export function pop(element, text, type = 'damage') {
  if (!element) return;
  const number = document.createElement('span'); number.className = `float-number ${type}`; number.textContent = text;
  element.append(number); setTimeout(() => number.remove(), 1000);
}
export function flash(element, big = false) {
  if (!element) return;
  element.classList.remove('hit-flash'); void element.offsetWidth; element.classList.add('hit-flash');
  setTimeout(() => element.classList.remove('hit-flash'), 350);
  if (big && !reduced.matches) {
    const stage = document.querySelector('.battle-stage');
    stage?.classList.remove('shake'); if (stage) { void stage.offsetWidth; stage.classList.add('shake'); }
  }
}
export async function showEvents(events) {
  for (const ev of events) {
    const enemy = document.querySelector(`[data-enemy="${ev.target}"] .character-wrap`);
    const player = document.querySelector('.keeper .character-wrap');
    if (ev.type === 'hit' || ev.type === 'burn') { pop(enemy, ev.value || 'blocked', ev.type === 'burn' ? 'burn-number' : 'damage'); flash(enemy, ev.value >= 15); sound('hit'); }
    else if (ev.type === 'playerHit') { pop(player, ev.value || 'blocked', 'damage'); flash(player, ev.value >= 10); sound('hit'); }
    else if (ev.type === 'block') { pop(player, `+${ev.value}`, 'block-number'); sound('block'); }
    else if (ev.type === 'heal') pop(player, `+${ev.value}`, 'heal-number');
    else if (ev.type === 'status' || ev.type === 'enemyBlock') pop(enemy, `+${ev.value} ${ev.label || 'block'}`, 'status-number');
    else if (ev.type === 'playerStatus') pop(player, `${ev.value} ${ev.label}`, 'status-number');
    else if (ev.type === 'energy') { pop(document.querySelector('.energy-orb'), `+${ev.value}`, 'heal-number'); sound('card'); }
    await wait(ev.type === 'hit' || ev.type === 'playerHit' ? 140 : 80);
  }
}
