import { mulberry32 } from './random.js';

// All illustrations are drawn locally. A fixed cosmetic seed produces consistent
// engraving marks without consuming any of the run's gameplay randomness.
function setup(canvas, w, h) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  return ctx;
}
function path(c, points, fill, stroke = '#a28b65', width = 1) {
  c.beginPath();
  points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
}
function line(c, x, y, x2, y2, color = '#80684b', width = 1) {
  c.strokeStyle = color; c.lineWidth = width; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
}
function ellipse(c, x, y, rx, ry, fill, stroke, rotation = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); }
}
function glow(c, x, y, radius, strength = .4) {
  const g = c.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, `rgba(245,161,68,${strength})`); g.addColorStop(.3, `rgba(217,111,50,${strength * .4})`); g.addColorStop(1, 'rgba(217,111,50,0)');
  c.fillStyle = g; c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}
function etch(c, rng, region, count, color = '#8a7353') {
  const [x, y, w, h] = region;
  for (let i = 0; i < count; i++) {
    const a = x + rng() * w, b = y + rng() * h;
    line(c, a, b, a + 2 + rng() * 6, b - 2 - rng() * 6, color, .5);
  }
}
export function drawScene(canvas, variant = 'combat') {
  const w = 1400, h = 650, c = setup(canvas, w, h), rng = mulberry32(8314);
  const bg = c.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#201f19'); bg.addColorStop(.58, '#343126'); bg.addColorStop(1, '#171610');
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  glow(c, 960, 235, 380, .15);
  ellipse(c, 992, 132, 45, 45, '#b4a686');
  ellipse(c, 978, 120, 44, 44, '#29291f');
  for (let i = 0; i < 13; i++) {
    const x = 300 + i * 77, y = 210 + rng() * 70, height = 70 + rng() * 110;
    path(c, [[x - 18, 420], [x - 18, y], [x - 7, y], [x, y - height * .48], [x + 7, y], [x + 18, y], [x + 18, 420]], '#282920', '#494735', .6);
    line(c, x, y - height * .55, x, y - height * .4, '#5e5740', 1);
    c.fillStyle = '#5f593e'; c.fillRect(x - 2, y + 13, 4, 12);
  }
  for (let layer = 0; layer < 3; layer++) {
    const color = ['#303126', '#24271f', '#191e17'][layer];
    for (let i = 0; i < 10; i++) {
      const x = i * 155 + rng() * 65 - 60, base = 440 + layer * 35;
      const top = 30 + rng() * 200 - layer * 50, trunk = 5 + layer * 5;
      path(c, [[x - trunk, base], [x - 2, top], [x + 4, top - 35], [x + trunk, base]], color, null);
      for (let b = 0; b < 5; b++) {
        const by = top + 25 + b * 40, side = b % 2 ? 1 : -1, bx = x + side * (35 + rng() * 70);
        line(c, x, by + 45, bx, by - 15, color, 3 + layer * 2);
        line(c, bx, by - 15, bx + side * 12, by - 58, color, 2);
        line(c, bx, by - 15, bx - side * 22, by - 42, color, 1.5);
      }
    }
  }
  path(c, [[0, 485], [1400, 435], [1400, 650], [0, 650]], '#25251c', null);
  for (let i = 0; i < 48; i++) {
    const x = rng() * w, y = 465 + rng() * 185;
    line(c, x, y, x + 15 + rng() * 70, y - 2, '#494333', .7);
    if (i % 3 === 0) line(c, x + 10, y, x + 5, y + 12, '#3b372a', .7);
  }
  for (const x of [155, 1210]) {
    path(c, [[x - 20, 480], [x - 14, 280], [x - 22, 270], [x, 250], [x + 22, 270], [x + 14, 280], [x + 20, 480]], '#26271e', '#5d533b');
    glow(c, x, 258, 85, .32); ellipse(c, x, 258, 3, 9, '#e6ac5e');
    for (let i = 0; i < 5; i++) line(c, x - 12, 300 + i * 30, x + 12, 297 + i * 30, '#514b36', .6);
  }
  for (let i = 0; i < 130; i++) {
    const x = rng() * w, y = 495 + rng() * 155;
    if (x > 250 && x < 1140 && y < 600) continue;
    line(c, x, y, x + rng() * 13 - 6, y - rng() * 25, '#52563b', .8);
  }
  for (let i = 0; i < 40; i++) {
    const x = rng() * w, y = 90 + rng() * 440;
    ellipse(c, x, y, rng() * 1.4 + .4, .7, i % 3 ? '#948562' : '#d5954b');
  }
  if (variant === 'title') {
    c.save(); c.translate(815, 210); c.scale(1.05, 1.05); keeper(c); c.restore();
    c.save(); c.translate(1035, 260); c.scale(.75, .75); creature(c, 'wretch', rng); c.restore();
  }
  const vignette = c.createRadialGradient(w / 2, h / 2, 120, w / 2, h / 2, 800);
  vignette.addColorStop(0, 'rgba(15,13,9,0)'); vignette.addColorStop(1, 'rgba(15,13,9,.7)');
  c.fillStyle = vignette; c.fillRect(0, 0, w, h);
}
function keeper(c) {
  const rng = mulberry32(440);
  glow(c, 193, 176, 145, .32);
  ellipse(c, 133, 304, 100, 13, '#10140f');
  path(c, [[117, 86], [65, 127], [43, 196], [20, 264], [52, 251], [45, 283], [78, 270], [86, 298], [119, 264], [165, 285], [179, 262], [168, 165], [148, 103]], '#555b40', '#a3a17a');
  path(c, [[107, 125], [69, 186], [54, 252], [113, 233], [117, 151]], '#373c2d', '#848765');
  for (let i = 0; i < 10; i++) line(c, 110, 130, 42 + i * 12, 265 + Math.sin(i) * 11, '#747653', .65);
  ellipse(c, 75, 205, 10, 16, '#b7ab7c', '#cdc08a', .6);
  ellipse(c, 75, 205, 5, 8, '#434632', '#807e56', .6);
  path(c, [[109, 153], [113, 249], [101, 293], [115, 303], [134, 292], [135, 223], [146, 294], [171, 299], [172, 289], [157, 239], [151, 156]], '#27281e', '#8c8260');
  path(c, [[103, 146], [157, 145], [150, 173], [110, 179]], '#8e7650', '#b79b67');
  line(c, 120, 169, 117, 237, '#c7b487', 2);
  path(c, [[131, 116], [158, 134], [179, 160], [187, 148], [197, 155], [186, 183], [168, 181], [139, 151]], '#5b5a40', '#aea078');
  ellipse(c, 187, 153, 7, 9, '#d5c69e', '#948562');
  path(c, [[89, 118], [91, 72], [111, 42], [129, 36], [154, 65], [160, 113], [141, 131], [117, 125]], '#686a4b', '#b2aa7f');
  path(c, [[104, 73], [129, 59], [147, 79], [144, 104], [127, 118], [109, 103]], '#d0c5a1', '#eee0b7');
  ellipse(c, 116, 88, 4, 7, '#302e24', null, -.2); ellipse(c, 137, 88, 4, 7, '#302e24', null, .2);
  line(c, 126, 93, 126, 105, '#73684c', 1);
  line(c, 107, 65, 99, 39, '#b3a57b', 2); line(c, 144, 66, 155, 35, '#b3a57b', 2);
  ellipse(c, 98, 37, 2, 3, '#d2b878'); ellipse(c, 155, 34, 2, 3, '#d2b878');
  line(c, 194, 153, 194, 164, '#d6b47d', 2);
  path(c, [[181, 170], [194, 159], [207, 170], [204, 198], [184, 198]], '#3c3221', '#d9ad62', 1.5);
  path(c, [[186, 174], [202, 174], [200, 191], [188, 191]], '#b66b28', '#f4c675');
  ellipse(c, 194, 183, 3, 9, '#ffe7a2'); line(c, 177, 199, 210, 199, '#c99e60', 2);
  etch(c, rng, [95, 115, 55, 50], 30, '#a39a71');
  ellipse(c, 219, 136, 7, 3, '#d6c695', null, -.5); ellipse(c, 229, 133, 7, 3, '#d6c695', null, .5);
}
function creature(c, type, rng) {
  ellipse(c, 137, 296, 95, 12, '#10120d');
  if (type === 'larva') {
    for (let i = 0; i < 7; i++) {
      const x = 55 + i * 22, y = 251 - Math.sin(i / 6 * Math.PI) * 25;
      ellipse(c, x, y, 25, 31, i % 2 ? '#53523a' : '#656044', '#a79b6a', -.2);
      line(c, x - 7, y + 25, x - 11, y + 44, '#8d8056', 2);
      line(c, x + 8, y + 25, x + 14, y + 41, '#8d8056', 2);
    }
    ellipse(c, 194, 236, 29, 33, '#352e21', '#b48a54');
    glow(c, 200, 231, 45, .45); ellipse(c, 196, 229, 3, 5, '#eeb86e'); ellipse(c, 214, 229, 3, 5, '#eeb86e');
    path(c, [[187, 247], [196, 242], [204, 251], [216, 241], [218, 258]], '#18170f', '#a98655');
    return;
  }
  if (type === 'hound') {
    path(c, [[31, 165], [67, 170], [106, 153], [143, 164], [170, 131], [190, 143], [219, 178], [226, 205], [200, 215], [177, 208], [155, 221], [159, 285], [178, 296], [149, 296], [134, 237], [87, 233], [68, 282], [80, 295], [50, 295], [55, 224], [42, 211]], '#3b3728', '#a8885b', 1.5);
    path(c, [[174, 153], [177, 112], [194, 151]], '#342f24', '#a8885b');
    path(c, [[194, 183], [224, 197], [203, 209], [185, 201]], '#201d15', '#a8885b');
    for (let i = 0; i < 5; i++) path(c, [[193 + i * 5, 197], [196 + i * 5, 206], [198 + i * 5, 198]], '#c3b185', null);
    glow(c, 194, 173, 50, .45); ellipse(c, 191, 174, 4, 3, '#f0a450');
    for (let i = 0; i < 10; i++) line(c, 60 + i * 10, 180, 75 + i * 6, 224, '#756344', .7);
    path(c, [[46, 185], [20, 148], [12, 112], [25, 138], [57, 173]], '#373425', '#8c7951');
    return;
  }
  if (type === 'widow') {
    ellipse(c, 132, 186, 47, 61, '#4b3928', '#bc9360');
    ellipse(c, 135, 239, 33, 31, '#3c3022', '#a28559');
    for (let i = 0; i < 4; i++) for (const side of [-1, 1]) {
      const x = 132 + side * 28, y = 174 + i * 21;
      line(c, x, y, x + side * (50 + i * 5), y - 52 + i * 13, '#ad8958', 3);
      line(c, x + side * (50 + i * 5), y - 52 + i * 13, x + side * (58 + i * 8), 291, '#76583a', 3);
    }
    glow(c, 135, 230, 60, .45);
    for (let i = 0; i < 6; i++) ellipse(c, 116 + i * 7, 229 + (i % 2) * 6, 2, 3, '#f4b56a');
    path(c, [[120, 255], [115, 283], [132, 264], [143, 283], [149, 255]], '#aaa077', '#c2aa77');
    etch(c, rng, [112, 145, 38, 60], 50);
    return;
  }
  const sovereign = type === 'sovereign', sentinel = type === 'sentinel', acolyte = type === 'acolyte';
  if (sovereign) {
    glow(c, 134, 105, 150, .28);
    c.strokeStyle = '#aa8a51'; c.lineWidth = 1; c.beginPath(); c.arc(132, 100, 74, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    for (let i = 0; i < 7; i++) {
      const x = 85 + i * 16, y = 54 - Math.sin(i / 6 * Math.PI) * 24;
      line(c, x, 86, x, y, '#ab9469', 5); ellipse(c, x, y - 5, 2, 7, '#e2a85a');
    }
  }
  const cloak = sovereign ? '#5a4430' : acolyte ? '#494a36' : sentinel ? '#474330' : '#40382b';
  path(c, [[97, 109], [65, 139], [54, 205], [29, 292], [69, 281], [85, 300], [119, 279], [145, 300], [169, 280], [205, 292], [182, 211], [173, 142], [151, 114]], cloak, '#aa8b5f', 1.3);
  for (let i = 0; i < 13; i++) {
    const x = 62 + i * 10;
    line(c, 102 + i * 3, 135, x, 283 + Math.sin(i * 4) * 9, '#806a48', .8);
  }
  if (!acolyte) {
    path(c, [[94, 151], [145, 144], [160, 204], [103, 220], [83, 185]], '#353226', '#998357');
    for (let i = 0; i < 4; i++) line(c, 95, 159 + i * 14, 149, 154 + i * 13, '#aa8b5b');
    glow(c, 122, 182, 65, .4); path(c, [[119, 163], [134, 175], [121, 203], [113, 185]], '#a95c2b', '#c58142');
  }
  path(c, [[76, 137], [53, 168], [40, 231], [51, 251], [65, 244], [57, 227], [77, 182], [100, 151]], cloak, '#a1855d');
  path(c, [[158, 136], [184, 162], [200, 222], [185, 244], [173, 240], [181, 220], [163, 184], [145, 152]], cloak, '#a1855d');
  for (let i = 0; i < 3; i++) { line(c, 42 + i * 5, 237, 38 + i * 6, 262, '#bda170', 1.5); line(c, 180 + i * 5, 232, 178 + i * 7, 258, '#bda170', 1.5); }
  path(c, [[98, 100], [91, 72], [105, 52], [137, 45], [157, 69], [148, 109], [131, 130], [110, 118]], '#655037', '#ba9762');
  path(c, [[104, 77], [123, 69], [145, 78], [139, 105], [123, 114], [108, 101]], '#27251b', '#a38758');
  glow(c, 126, 89, 47, .38);
  ellipse(c, 113, 89, 3, 4, '#f5b363'); ellipse(c, 135, 87, 3, 4, '#f5b363');
  path(c, [[114, 103], [123, 99], [134, 103], [128, 108]], '#b7955e', null);
  if (sentinel) {
    line(c, 194, 120, 212, 294, '#bba173', 4);
    path(c, [[190, 125], [180, 76], [203, 40], [211, 86], [201, 123]], '#74705a', '#c4b489');
    line(c, 199, 61, 198, 112, '#d7c18c');
    path(c, [[45, 172], [89, 168], [85, 244], [66, 266], [42, 239]], '#3d422f', '#b1a275', 2);
    path(c, [[57, 184], [76, 185], [73, 234], [64, 247], [54, 230]], null, '#7f8660');
  }
  if (acolyte) {
    line(c, 193, 134, 213, 296, '#ac966c', 3);
    ellipse(c, 189, 116, 13, 19, null, '#b49e6a');
    glow(c, 189, 115, 65, .4); ellipse(c, 189, 115, 3, 9, '#f1b569');
  }
  if (type === 'wretch') {
    line(c, 111, 56, 90, 28, '#a38d63', 3); line(c, 90, 28, 86, 7, '#a38d63', 2);
    line(c, 139, 50, 163, 21, '#a38d63', 3); line(c, 163, 21, 180, 14, '#a38d63', 2);
    line(c, 95, 34, 77, 30, '#a38d63', 2); line(c, 158, 27, 152, 9, '#a38d63', 2);
  }
  etch(c, rng, [99, 53, 39, 22], 18, '#a08760');
}
export function drawCharacter(canvas, type) {
  const c = setup(canvas, 270, 330);
  if (type === 'keeper') keeper(c); else creature(c, type, mulberry32(192));
}
export function drawCardArt(canvas, type, kind = 'Attack') {
  const c = setup(canvas, 180, 112), rng = mulberry32(51 + type.length);
  const bg = c.createRadialGradient(90, 54, 5, 90, 54, 95);
  bg.addColorStop(0, kind === 'Attack' ? '#6d492b' : kind === 'Power' ? '#626047' : '#4a533c'); bg.addColorStop(1, '#24261c');
  c.fillStyle = bg; c.fillRect(0, 0, 180, 112);
  c.strokeStyle = '#8b7953'; c.lineWidth = .5;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(90, 56, 32 + i * 9, 0, Math.PI * 2); c.stroke(); }
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2;
    line(c, 90 + Math.cos(a) * 48, 56 + Math.sin(a) * 48, 90 + Math.cos(a) * 52, 56 + Math.sin(a) * 52, '#9c8c65', .5);
  }
  if (type === 'blade') {
    path(c, [[74, 84], [111, 17], [118, 13], [118, 24], [82, 88]], '#d5c5a0', '#f4dfb1');
    line(c, 78, 82, 115, 19, '#817552'); line(c, 65, 77, 91, 92, '#bc9358', 4); line(c, 76, 87, 65, 105, '#a48655', 5);
    for (let i = 0; i < 9; i++) line(c, 42 + i * 3, 66 + i * 3, 72 + i * 4, 61 + i * 3, '#bd7740', .6);
  } else if (type === 'shield') {
    path(c, [[90, 16], [120, 29], [116, 72], [90, 96], [64, 72], [60, 29]], '#687052', '#d0c29a', 1.5);
    path(c, [[90, 26], [109, 36], [106, 69], [90, 84], [74, 69], [71, 36]], null, '#b9ba8a');
    line(c, 90, 33, 90, 73, '#d7c89a', 2); line(c, 80, 53, 100, 53, '#d7c89a', 2);
  } else if (type === 'moth') {
    for (const side of [-1, 1]) {
      c.beginPath(); c.moveTo(90, 54); c.bezierCurveTo(90 + side * 60, 2, 90 + side * 61, 38, 90 + side * 36, 65); c.bezierCurveTo(90 + side * 52, 99, 90 + side * 12, 96, 90, 63); c.closePath(); c.fillStyle = '#bbb58b'; c.fill(); c.strokeStyle = '#e5d6aa'; c.stroke();
      ellipse(c, 90 + side * 29, 45, 8, 11, '#515a3e', '#787e58', side * .5); ellipse(c, 90 + side * 29, 45, 3, 5, '#ded2a7');
      line(c, 90, 55, 90 + side * 36, 32, '#797c52'); line(c, 90, 61, 90 + side * 25, 81, '#797c52');
      line(c, 90, 40, 90 + side * 12, 23, '#d0c090');
    }
    ellipse(c, 90, 57, 4, 21, '#645b3a', '#e1c994');
  } else if (type === 'lantern') {
    glow(c, 90, 60, 55, .7);
    path(c, [[69, 37], [90, 22], [111, 37], [107, 84], [73, 84]], '#443a26', '#d9b879', 1.5);
    path(c, [[77, 44], [103, 44], [101, 76], [79, 76]], '#ab6a2d', '#e4bf74');
    ellipse(c, 90, 63, 5, 15, '#fce1a0'); line(c, 67, 86, 113, 86, '#d5ad6c', 3); line(c, 90, 44, 90, 80, '#79512c');
    c.strokeStyle = '#d7b478'; c.beginPath(); c.arc(90, 20, 7, Math.PI, 0); c.stroke();
  } else if (type === 'flame') {
    glow(c, 90, 64, 60, .65);
    c.beginPath(); c.moveTo(89, 95); c.bezierCurveTo(48, 83, 60, 53, 76, 44); c.bezierCurveTo(71, 65, 91, 57, 87, 15); c.bezierCurveTo(118, 42, 98, 49, 113, 41); c.bezierCurveTo(134, 78, 111, 94, 89, 95); c.fillStyle = '#c27a3d'; c.fill(); c.strokeStyle = '#edba75'; c.stroke();
    path(c, [[82, 88], [78, 72], [91, 61], [89, 44], [105, 74], [96, 90]], '#f2d49a', null);
  } else if (type === 'vial') {
    path(c, [[80, 19], [100, 19], [98, 44], [118, 83], [114, 94], [65, 94], [62, 83], [82, 44]], '#5a6344', '#d4ca9d', 1.5);
    path(c, [[73, 68], [105, 68], [113, 85], [108, 88], [71, 88], [67, 83]], '#9f995b', '#c8b778'); line(c, 78, 22, 102, 22, '#b1945d', 4);
    for (let i = 0; i < 8; i++) ellipse(c, 74 + rng() * 30, 69 + rng() * 15, 1, 1, '#dfc88d');
  } else if (type === 'bell') {
    path(c, [[66, 80], [73, 67], [74, 44], [84, 30], [99, 30], [108, 44], [109, 67], [116, 80]], '#958158', '#e1c793', 1.5);
    line(c, 63, 83, 118, 83, '#d0b781', 3); ellipse(c, 91, 89, 5, 5, '#c6a76b'); line(c, 91, 18, 91, 29, '#c6a76b', 3);
  } else {
    c.beginPath(); c.moveTo(43, 56); c.bezierCurveTo(69, 20, 109, 20, 137, 56); c.bezierCurveTo(108, 89, 70, 89, 43, 56); c.fillStyle = '#b9aa7e'; c.fill(); c.strokeStyle = '#ded0a2'; c.stroke();
    ellipse(c, 90, 56, 18, 22, '#667050', '#8b9167'); ellipse(c, 90, 56, 6, 18, '#272b20', '#c0b687');
  }
  etch(c, rng, [0, 0, 180, 112], 55, '#a18b5b35');
}
export function paintArt(root = document) {
  root.querySelectorAll('canvas[data-scene]').forEach(c => { drawScene(c, c.dataset.scene); if (c.dataset.scene === 'combat') drift(c); });
  root.querySelectorAll('canvas[data-character]').forEach(c => drawCharacter(c, c.dataset.character));
  root.querySelectorAll('canvas[data-card-art]').forEach(c => drawCardArt(c, c.dataset.cardArt, c.dataset.kind));
}
function drift(canvas) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  const base = document.createElement('canvas'); base.width = canvas.width; base.height = canvas.height;
  base.getContext('2d').drawImage(canvas, 0, 0);
  const c = canvas.getContext('2d'), rng = mulberry32(731), w = 1400, h = 650;
  const sparks = Array.from({length:24}, () => ({x:rng()*w,y:rng()*h,r:.6+rng()*1.2,s:7+rng()*13,p:rng()*6.28}));
  let last = performance.now(), time = 0;
  function frame(now) {
    if (!canvas.isConnected || reduced.matches) return;
    const dt = Math.min(now-last, 50)/1000; last = now;
    if (!document.hidden) {
      time += dt; c.save(); c.setTransform(1,0,0,1,0,0); c.drawImage(base,0,0); c.restore();
      for (const p of sparks) {
        p.y -= p.s*dt; if (p.y < -5) p.y = h+5;
        c.globalAlpha = .2 + .3*(1+Math.sin(time+p.p))/2;
        ellipse(c,p.x+Math.sin(time*.6+p.p)*15,p.y,p.r,p.r,'#efb06c');
      }
      c.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
