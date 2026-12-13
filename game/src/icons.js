// Small original line glyphs; shared by controls, cards, and the illustrated map.
const paths = {
  blade: '<path d="m8 17 9-13 3-1-1 4-12 12M4 15l5 5M3 21l3-3M11 13l3 3"/>',
  shield: '<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6zM12 7v10M8 12h8"/>',
  flame: '<path d="M13 2c2 7-4 7-2 12 2-1 3-3 4-5 5 5 5 12-3 13C2 21 3 12 7 8c-1 5 1 6 2 6-2-5 2-8 4-12Z"/>',
  lantern: '<path d="M9 5V3h6v2M6 8h12l-2 12H8ZM5 8l7-4 7 4M7 20h10M12 11v5M10 15h4"/>',
  moth: '<path d="M12 8v12M10 8l-2-4M14 8l2-4M12 11C6 3 2 5 3 11c0 4 5 6 9 3C7 15 5 18 7 21l5-5M12 11c6-8 10-6 9 0 0 4-5 6-9 3 5 1 7 4 5 7l-5-5"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  vial: '<path d="M9 3h6M10 3v6l-5 9c-1 2 0 3 2 3h10c2 0 3-1 2-3l-5-9V3M8 15h8"/>',
  bell: '<path d="M5 17h14l-2-4V9a5 5 0 0 0-10 0v4ZM10 20h4M12 2v2"/>',
  coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/><path d="M12 8v8M9 10h6M9 14h6"/>',
  heart: '<path d="M12 21C-4 10 4-3 12 6c8-9 16 4 0 15Z"/>',
  skull: '<path d="M8 20v-4c-7-3-4-13 4-13s11 10 4 13v4ZM10 20v-3M14 20v-3"/><circle cx="8" cy="10" r="1.5"/><circle cx="16" cy="10" r="1.5"/><path d="m11 14 1-2 1 2"/>',
  camp: '<path d="m3 21 9-18 9 18ZM12 11l-5 10M12 11l5 10M8 21h8M3 6h4M5 4v4M18 4h3"/>',
  chest: '<path d="M3 11V7c0-2 18-2 18 0v13H3ZM3 11h18M10 10h4v5h-4ZM6 5v5M18 5v5"/>',
  crown: '<path d="m3 6 4 4 5-7 5 7 4-4-3 12H6ZM6 21h12M9 14h6"/>',
  spool: '<path d="M5 4h14M5 20h14M7 4v16M17 4v16M7 8l10 4M7 12l10 4M7 16l10-8"/>',
  fang: '<path d="M6 3c0 8 3 15 12 18-1-7 2-11 0-17-4 3-8 2-12-1Z"/>',
  map: '<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15M15 6v15"/>',
  deck: '<rect x="7" y="3" width="13" height="17" rx="2"/><path d="M4 6v15h13M11 8l5 7M16 8l-5 7"/>',
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12 5 5 9-11"/>',
  strength: '<path d="m5 18 3-9 3 3 3-8 5 14ZM3 21h18"/>',
  weak: '<path d="m14 3-7 10h7l-4 8M4 4l16 16"/>',
  vulnerable: '<path d="m12 3 9 17H3ZM12 8v6M12 17v1"/>',
  energy: '<path d="m14 2-9 12h6l-1 8 9-13h-6Z"/>',
  rest: '<path d="M4 17h16M5 17V8M19 17V8M5 11h14M7 7h4v4M5 20v-3M19 20v-3"/>',
  upgrade: '<path d="m5 10 7-7 7 7M12 3v17M5 21h14"/>'
};
export function icon(name, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.flame}</svg>`;
}
