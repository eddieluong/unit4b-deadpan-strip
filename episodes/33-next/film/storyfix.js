// UNIT 4B · Tập 24 STORY-FIX KEYFRAMES (STORYFIX-Tap23-24.md "Tập 24"). Loaded with ?story=1; shoot with story.mjs -> stills/story_*.png
import { W, H, ctx, INK, SK, MUSTARD, RED, spen, lerp, text, title, armTube, steve, snug, hand, quad, roundPoly, ellipsePts, paper, panel, boilFrame } from './flat.js';
import { capText, glow } from './props.js';
import { pts4, kitchenBG, counter, fridge, tray, glass, bowl, note } from './kitchen.js';
import { night, NIGHT_STILL } from './keys.js';

const TITLE = ['POV: someone put the', 'ice tray back EMPTY'];
const CAT = '#3d4153', CATD = '#2a2d3a';
export const ST = { t: 0, live: false };   // local time of an insert when played inside the film (scene.js)
const pen = (seed, w = 6) => spen(0.1, seed, w);
const tintAll = (rgb, a) => { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(${rgb},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); };

// ---------- new props ----------
// lonely table for one: chair back behind, plate + fork + knife, tablecloth to the floor
function chairBack(cx, top, bot) {
  const p = pen(120, 7);
  quad([[cx - 215, top], [cx + 215, top], [cx + 215, bot], [cx - 215, bot]], '#8a5a3a', p, 7);
  ctx.fillStyle = '#6e4529'; for (let i = 0; i < 4; i++) ctx.fillRect(cx - 190 + i * 100, top + 30, 52, bot - top - 60);
}
function tableForOne(topY) {
  const p = pen(121, 7);
  quad([[300, topY], [780, topY], [810, topY + 34], [270, topY + 34]], '#b98a5a', p, 7);                       // top slab
  quad([[320, topY + 34], [760, topY + 34], [790, topY + 330], [290, topY + 330]], '#cfd8e6', p, 7);            // tablecloth
  for (let i = 0; i < 4; i++) p.line([[360 + i * 120, topY + 60], [350 + i * 125, topY + 310]], 4, 'rgba(42,34,48,0.18)');
  for (const x of [330, 750]) quad([[x - 12, topY + 330], [x + 12, topY + 330], [x + 12, topY + 440], [x - 12, topY + 440]], '#6e4529', p, 6);
  // one plate, one fork, one knife
  ctx.fillStyle = '#f7f3ea'; ctx.beginPath(); ctx.ellipse(540, topY + 8, 150, 26, 0, 0, 7); ctx.fill(); p.outline(ellipsePts(540, topY + 8, 150, 26, 28), true, 6);
  ctx.fillStyle = '#e4dccb'; ctx.beginPath(); ctx.ellipse(540, topY + 10, 92, 14, 0, 0, 7); ctx.fill();
  p.line([[370, topY + 6], [370, topY + 24]], 9, '#c9d0dc'); p.line([[708, topY + 6], [708, topY + 24]], 9, '#c9d0dc');
}
// cat paw (round, toe beans) on a short forearm; curl 0..1 closes the toes
function paw(x, y, r, ang, curl) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  quad(ellipsePts(0, 0, r, r * 0.8, 24), CAT, pen(130, 6), 6);
  ctx.fillStyle = '#d6879a'; ctx.beginPath(); ctx.ellipse(r * 0.12, r * 0.18, r * 0.34, r * 0.28, 0, 0, 7); ctx.fill();
  for (const dx of [-0.52, -0.18, 0.18, 0.52]) { ctx.beginPath(); ctx.ellipse(r * dx, -r * 0.34 - curl * r * 0.1, r * 0.13, r * 0.16, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = '#f2f2f2'; ctx.lineWidth = 5; ctx.lineCap = 'round';          // tiny claws, they don't help
  for (const dx of [-0.52, -0.18, 0.18, 0.52]) { ctx.beginPath(); ctx.moveTo(r * dx, -r * 0.5); ctx.lineTo(r * dx + 4, -r * 0.5 - 14 + curl * 8); ctx.stroke(); }
  ctx.restore();
}
// phone body (portrait), screen colour/inner callback; (cx,cy) centre
function phoneBody(cx, cy, w, h, screen, inner) {
  quad(roundPoly(pts4(cx, cy, w, h), 46), '#1b1b22', pen(140, 9), 9);
  ctx.save(); ctx.beginPath(); ctx.roundRect(cx - w / 2 + 24, cy - h / 2 + 30, w - 48, h - 60, 30); ctx.clip(); ctx.fillStyle = screen; ctx.fillRect(cx - w / 2, cy - h / 2, w, h); if (inner) inner(cx - w / 2 + 24, cy - h / 2 + 30, w - 48, h - 60); ctx.restore();
}
const recDot = (x, y, r, on = true) => { if (on) { ctx.fillStyle = '#ff2b2b'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } };
const spark = (x, y, r0, r1, n = 6) => { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let q = 0; q < n; q++) { const a = -Math.PI * (0.05 + 0.9 * q / (n - 1)); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); } ctx.restore(); };

// ---------- frames ----------
const F = [];
const frame = (name, cap, stress, fn) => F.push({ name, cap, stress, fn });

// 01 "One man." : wide-ish night shot, Steve alone at a table for one
frame('01', ['One man.'], ['MAN'], () => {
  kitchenBG(1500);
  { const p = pen(110, 7); quad([[70, 360], [330, 360], [330, 840], [70, 840]], '#121a40', p, 8); ctx.fillStyle = '#f5f0c8'; ctx.beginPath(); ctx.arc(230, 480, 44, 0, 7); ctx.fill(); ctx.fillStyle = '#121a40'; ctx.beginPath(); ctx.arc(250, 468, 40, 0, 7); ctx.fill(); p.line([[200, 360], [200, 840]], 7, INK); p.line([[70, 600], [330, 600]], 7, INK); }
  // pendant lamp over the one table
  { const p = pen(111, 6); p.line([[540, 170], [540, 340]], 5, INK); quad([[470, 420], [610, 420], [580, 340], [500, 340]], '#e8b830', p, 6); }
  glow(540, 760, 760, '255,225,150', 0.28);
  const s = 15, X = 540, Y = 1920, shy = Y - 60 * s, TOP = 1345;
  chairBack(540, 900, TOP);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, TOP); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: ST.live && (ST.t % 1.1) < 0.14 ? 0.95 : 0.5, brow: 'flat', mouth: 'line', look: ST.live ? 0.5 * Math.sin(ST.t * 1.3) : 0, tilt: ST.live ? 0.035 * Math.sin(ST.t * 2.6) : 0, legPts: [], fx: [] }, 0, 1, false);
  armTube([[X - 8 * s, shy], [380, 1250], [410, 1318]], 50, MUSTARD, 33); armTube([[X + 8 * s, shy], [700, 1250], [670, 1318]], 50, MUSTARD, 34);
  hand(410, 1318, 40, 0, SK, 71); hand(670, 1318, 40, 0, SK, 72);
  ctx.restore();
  tableForOne(TOP);
  tintAll('150,165,215', 0.35);
});

// 02 "The cat has no THUMBS." : paw grips the tray edge (a), slides off, tray skids (b)
function thumbs(k) {
  const slid = k > 0.5;
  kitchenBG(1560); counter(1330, -20, W + 20);
  const trx = lerp(420, 380, k), try_ = 1175, rot = lerp(-0.03, -0.12, k);
  snug(830, 1330, 13, { eyes: 'dot', lid: slid ? 0.25 : 0.45, mouth: 'line', tail: slid ? 0.8 : 0.2, fx: [] });
  tray(trx, try_, 600, 360, rot);
  const pw = [lerp(620, 600, k), lerp(1050, 1325, k)], ang = lerp(-0.25, 0.5, k);
  armTube([[800, 1160], [lerp(800, pw[0], 0.5), lerp(1160, pw[1], 0.5) - 20], pw], 70, CAT, 36);
  paw(pw[0], pw[1], 70, ang, lerp(1, 0.2, k));
  if (slid) { const q = pen(131, 6); for (const [x, y] of [[560, 1160], [520, 1215], [610, 1250]]) q.line([[x + 70, y - 40], [x - 10, y + 22]], 7, 'rgba(42,34,48,0.55)'); }
  else { ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (const dx of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(620 + dx * 34, 962); ctx.lineTo(620 + dx * 44, 930); ctx.stroke(); } ctx.restore(); }
}
frame('02_a', ['The cat has no', 'THUMBS.'], ['THUMBS'], () => thumbs(0));
frame('02_b', ['The cat has no', 'THUMBS.'], ['THUMBS'], () => thumbs(1));

// 03 marker writes the note; SEE gets underlined hard (a: mid-stroke under "SE", b: hard double underline under all of SEE). Everything is drawn in note space so it lines up with the text.
function marker(done) {
  const dn = done === true || done >= 1, fr = typeof done === 'number' && !dn ? 0.1 + 0.6 * done : 0.67;
  ctx.fillStyle = '#dfe5ee'; ctx.fillRect(0, 0, W, H);                       // freezer door close-up
  ctx.fillStyle = '#c3ccda'; ctx.fillRect(0, 1330, W, 14); glow(540, 380, 900, '190,235,255', 0.35);
  const NX = 540, NY = 900, S = 2.6, sz = 38, ROT = 0.03;
  ctx.save(); ctx.font = `400 ${sz}px "Patrick Hand"`; const whole = ctx.measureText('I SEE YOU.').width, pre = ctx.measureText('I ').width, see = ctx.measureText('SEE').width; ctx.restore();
  const x0 = -whole / 2 + pre, x1 = x0 + see, uy = -50 + (sz + 8) + 27;                       // note-space underline span and y
  const toScr = (x, y) => [NX + S * (x * Math.cos(ROT) - y * Math.sin(ROT)), NY + S * (x * Math.sin(ROT) + y * Math.cos(ROT))];
  ctx.save(); ctx.translate(NX, NY); ctx.scale(S, S); ctx.translate(-NX, -NY); note(NX, NY, ROT, ['REFILL IT.', 'I SEE YOU.'], sz); ctx.restore();
  ctx.save(); ctx.translate(NX, NY); ctx.scale(S, S); ctx.rotate(ROT);
  ctx.strokeStyle = '#c8312b'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const xe = dn ? x1 : lerp(x0, x1, fr);
  ctx.beginPath(); ctx.moveTo(x0, uy); ctx.lineTo(xe, uy + (dn ? 0 : 1));
  if (dn) { ctx.moveTo(x1, uy + 9); ctx.lineTo(x0, uy + 10); }
  ctx.stroke();
  if (dn) { ctx.strokeStyle = INK; ctx.lineWidth = 3.4; for (const [cx2, cy2, ax, ay] of [[-130, -110, -1, -1], [130, -110, 1, -1], [-130, 110, -1, 1], [130, 110, 1, 1]]) for (const k of [-0.5, 0, 0.5]) { const a = Math.atan2(ay, ax) + k; ctx.beginPath(); ctx.moveTo(cx2 + Math.cos(a) * 14, cy2 + Math.sin(a) * 14); ctx.lineTo(cx2 + Math.cos(a) * 30, cy2 + Math.sin(a) * 30); ctx.stroke(); } }   // slam ticks at the note corners
  ctx.restore();
  const [tx, ty] = dn ? toScr(x0 + 2, uy + 10) : toScr(xe, uy + 1);
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(Math.PI - 0.9);
  quad([[0, 0], [24, -190], [-24, -190]].map(([a, b]) => [a * 0.3, b * 0.3]), '#2a2230', pen(150, 5), 5);
  quad([[-34, -60], [34, -60], [34, -420], [-34, -420]], '#2f3f56', pen(151, 7), 7);
  quad([[-34, -300], [34, -300], [34, -420], [-34, -420]], '#c8312b', pen(152, 6), 6);
  hand(0, -470, 78, 0, SK, 71); armTube([[0, -470], [10, -620], [30, -900]], 90, MUSTARD, 34);
  ctx.restore();
}
frame('03_a', ['You REFILL it.'], ['REFILL'], () => marker(false));
frame('03_b', ['You REFILL it.'], ['REFILL'], () => marker(true));

// 04 "we WATCH.": viewer behind the phone; phone leans on the fruit bowl, screen toward us with REC, its camera aimed across the room at the open freezer
frame('04', ['And now... we WATCH.'], ['WATCH'], () => {
  kitchenBG(1560);
  // far side: the open freezer, glowing, the note on its door
  { const p = pen(160, 6); quad([[470, 560], [1000, 560], [1000, 1180], [470, 1180]], '#dfe5ee', p, 8); quad([[500, 600], [970, 600], [970, 1010], [500, 1010]], '#bfe6f5', p, 7); for (const y of [740, 880]) p.line([[500, y], [970, y]], 5, '#7fb7cf'); glow(735, 800, 560, '170,225,255', 0.55); }
  note(300, 760, -0.05, ['REFILL IT.', 'I SEE YOU.'], 30);
  { const p = pen(161, 7); quad([[0, 1230], [W, 1230], [W, 1250], [0, 1250]], '#e8e2d6', p, 6); }
  // sight line: lens -> freezer
  ctx.save(); ctx.setLineDash([26, 22]); ctx.strokeStyle = 'rgba(255,90,90,0.8)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(560, 1290); ctx.lineTo(700, 830); ctx.stroke(); ctx.restore();
  // foreground counter, fruit bowl, phone leaning on it
  counter(1330, -20, W + 20);
  { const p = pen(162, 7); const bx = 720, by = 1330; quad(roundPoly([[bx - 200, by - 120], [bx + 200, by - 120], [bx + 130, by + 6], [bx - 130, by + 6]], 50), '#f7f3ea', p, 7);
    for (const [fx, fy, c] of [[bx - 80, by - 150, '#d8402f'], [bx + 40, by - 168, '#e8b830'], [bx + 120, by - 140, '#7bb04a']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(fx, fy, 56, 0, 7); ctx.fill(); p.outline(ellipsePts(fx, fy, 56, 56, 24), true, 6); } }
  ctx.save(); ctx.translate(480, 1330); ctx.rotate(0.16 + (ST.live && ST.t > 0.9 ? 0.03 * Math.exp(-(ST.t - 0.9) * 7) * Math.sin(ST.t * 38) : 0)); ctx.translate(-480, -1330);
  phoneBody(480, 1130, 270, 440, '#1d2a2a', (x, y, w, h) => {
    ctx.fillStyle = '#3a5a52'; ctx.fillRect(x + 30, y + h * 0.3, w - 60, h * 0.4); ctx.fillStyle = '#bfe6f5'; ctx.fillRect(x + w * 0.42, y + h * 0.33, w * 0.4, h * 0.3);   // tiny live preview: freezer
    recDot(x + 36, y + 34, 15, !ST.live || Math.floor(ST.t * 3) % 2 === 0); text('REC', x + 104, y + 34, 36, '#ff7b7b', 'Patrick Hand', 0, '400'); });
  ctx.restore();
  glow(480, 1130, 360, '255,60,60', 0.2); if (!ST.live || (ST.t > 0.88 && ST.t < 1.3)) { spark(470, 1330, 90, 140); text('tink', 330, 1190, 52, '#fff', 'Patrick Hand', -0.3, '400'); }
});

// 05 "ZOOM. IN." : over-the-shoulder onto the phone; pinch-zoom step 1 (a) and step 2 (b); dark blurry figure at the freezer
function zoomShot(step) {
  kitchenBG(1560); tintAll('120,130,170', 0.7);
  const cx = 560, cy = 860, pw = 680, ph = 940;
  phoneBody(cx, cy, pw, ph, '#06130a', (x, y, w, h) => {
    ctx.save(); const z = lerp(1.25, 2.0, step - 1), fx = x + w * 0.5, fy = y + h * 0.5;
    ctx.translate(fx, fy + 40); ctx.scale(z, z); ctx.translate(-fx, -fy - 40);
    ctx.fillStyle = '#133a1a'; ctx.fillRect(x, y, w, h);
    quad([[x + 60, y + 150], [x + w - 60, y + 150], [x + w - 60, y + h - 40], [x + 60, y + h - 40]], '#2b7a3c', pen(170, 6), 7);                // freezer wall
    quad([[x + w * 0.52, y + 210], [x + w - 100, y + 210], [x + w - 100, y + 440], [x + w * 0.52, y + 440]], '#0c2a12', pen(171, 6), 6);      // open freezer
    glow(x + w * 0.75, y + 320, 260, '170,255,170', 0.5);
    ctx.filter = `blur(${lerp(12, 10, step - 1)}px)`; ctx.fillStyle = '#04100a';
    ctx.beginPath(); ctx.ellipse(x + w * 0.4, y + h * 0.42, 62, 70, 0, 0, 7); ctx.fill();                                                         // head
    ctx.fillRect(x + w * 0.4 - 70, y + h * 0.42 + 50, 140, 260); ctx.filter = 'none';                                                           // dark body
    ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; for (let yy = y; yy < y + h; yy += 7) ctx.fillRect(x, yy, w, 2);
    recDot(x + w - 140, y + 34, 13); text('REC', x + w - 80, y + 34, 32, '#d6ffd0', 'Patrick Hand', 0, '400'); text('2:13 AM', x + 140, y + 34, 32, '#d6ffd0', 'Patrick Hand', 0, '400');
    if (step > 0) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.roundRect(x + w / 2 - 70, y + h - 90, 140, 60, 30); ctx.fill(); text(step < 1.5 ? '1.5x' : '3x', x + w / 2, y + h - 60, 40, '#d6ffd0', 'Patrick Hand', 0, '400'); ctx.restore(); }
  });
  // pinch: one right hand, thumb + finger on the glass, spread a bit more each step (step 1 -> 2)
  const sp = lerp(60, 140, step - 1), pcx = 700, pcy = 1010, th = [pcx - sp, pcy + sp * 0.5], ix = [pcx + sp, pcy - sp * 0.5];
  armTube([[1100, 1560], [960, 1320], [pcx + 60, 1150]], 74, MUSTARD, 34);
  armTube([[pcx + 60, 1150], [(pcx + 60 + th[0]) / 2, 1110], th], 34, SK, 35); armTube([[pcx + 60, 1150], [(pcx + 60 + ix[0]) / 2 + 20, 1080], ix], 30, SK, 36);
  hand(pcx + 60, 1160, 54, 0, SK, 72); hand(th[0], th[1], 24, 0, SK, 73); hand(ix[0], ix[1], 21, 0, SK, 74);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const [p0, d] of [[th, -1], [ix, 1]]) { ctx.beginPath(); ctx.moveTo(p0[0] + d * 34, p0[1] - d * 17); ctx.lineTo(p0[0] + d * 84, p0[1] - d * 42); ctx.stroke(); } ctx.restore();
  ctx.save(); ctx.translate(0, ST.live ? 5 * Math.sin(ST.t * 3.2) : 0);
  // Steve over-the-shoulder, back of the head: round head, spiky black crown, ear, neck, yellow collar + hoodie, red tie knot peeking at the front; spoon hand low in the bowl, away from the phone
  { const p = pen(172, 8), HC = '#2b2220', hx = 150, hy = 1130;
    quad([[hx - 70, 1290], [hx + 80, 1290], [hx + 90, 1360], [hx - 80, 1360]], SK, pen(176, 6), 6);
    quad(ellipsePts(hx, hy, 190, 200, 40), HC, p, 9);
    quad([[hx - 175, hy - 70], [hx - 150, hy - 215], [hx - 100, hy - 150], [hx - 70, hy - 262], [hx - 10, hy - 170], [hx + 40, hy - 270], [hx + 80, hy - 170], [hx + 140, hy - 235], [hx + 150, hy - 120], [hx + 185, hy - 60], [hx + 120, hy - 140], [hx - 120, hy - 140]], HC, pen(177, 7), 7);
    quad(ellipsePts(hx + 182, hy + 50, 24, 40, 18), SK, pen(178, 6), 6);
    quad([[-90, 1360], [60, 1325], [250, 1325], [420, 1380], [470, 1560], [-90, 1560]], MUSTARD, pen(173, 7), 8);
    quad(ellipsePts(hx, 1340, 150, 40, 28), '#c98f1f', pen(179, 6), 6);
    quad([[hx + 120, 1345], [hx + 175, 1345], [hx + 160, 1400], [hx + 130, 1400]], RED, pen(180, 5), 5); }
  { const bx = 360, by = 1470; ctx.save(); ctx.translate(ST.live ? 7 * Math.sin(ST.t * 7) : 0, 0); quad(roundPoly([[bx - 110, by - 60], [bx + 110, by - 60], [bx + 70, by + 30], [bx - 70, by + 30]], 30), '#f7f3ea', pen(174, 6), 6);
    armTube([[330, 1440], [400, 1430], [450, 1410]], 50, MUSTARD, 33); hand(455, 1405, 34, 0, SK, 71);
    pen(175, 6).line([[455, 1400], [400, 1455]], 10, '#c9d0dc'); ctx.restore(); }
  ctx.restore();
}
frame('05_a', ['ZOOM. IN.'], ['ZOOM'], () => zoomShot(1));
frame('05_b', ['ZOOM. IN.'], ['ZOOM'], () => zoomShot(2));

// 06 reveal: full-screen night vision (no phone border), tie reads big
frame('06', ['ZOOM. IN.'], ['ZOOM'], () => night({ ...NIGHT_STILL, full: true, zoom: 1.75, zoomY: 1180, noBlink: true }));

// 07 "...Could be ANYONE.": a hand flips the phone face-down (a: mid-flip, edge-on, screen glow; b: face-down, camera dot), then the punch face
function flip(done) {
  kitchenBG(1560); counter(1200, -20, W + 20);
  bowl(240, 1200, 330, true);
  const cx = done ? 520 : 580, cy = 960;
  if (!done) {
    glow(cx, cy - 20, 520, '150,255,170', 0.35);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.42); ctx.scale(1, 0.42);      // edge-on, mid-flip
    quad(roundPoly(pts4(0, 0, 700, 380), 40), '#1b1b22', pen(180, 9), 9); ctx.fillStyle = '#6fe08a'; ctx.beginPath(); ctx.roundRect(-320, -150, 640, 300, 24); ctx.fill(); ctx.restore();
    const q = pen(181, 7); for (const [a, b] of [[-0.9, 0], [-0.6, 1], [0.1, 2]]) q.line([[cx + 380 * Math.cos(a), cy - 120 + 120 * Math.sin(a) * 1.4 - 40 * b], [cx + 460 * Math.cos(a), cy - 120 + 170 * Math.sin(a) * 1.4 - 40 * b]], 8, 'rgba(42,34,48,0.55)');   // flip motion arcs
    armTube([[1100, 1500], [960, 1100], [cx + 250, cy - 110]], 80, MUSTARD, 34); hand(cx + 250, cy - 110, 66, 0, SK, 72);
  } else {
    quad([[cx - 360, 1150], [cx + 360, 1150], [cx + 410, 1250], [cx - 410, 1250]].map(([a, b]) => [a, b - 20]), '#2a2a34', pen(182, 9), 9);
    ctx.fillStyle = '#14141a'; ctx.beginPath(); ctx.arc(cx + 300, 1160, 24, 0, 7); ctx.fill(); ctx.strokeStyle = '#444'; ctx.lineWidth = 6; ctx.stroke();    // camera lens
    ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(cx - 160, 1140, 12, 70);
    armTube([[1100, 1500], [940, 1320], [cx + 380, 1150]], 80, MUSTARD, 34); hand(cx + 380, 1150, 66, 0, SK, 72);
    spark(cx, 1120, 60, 100, 4);
  }
}
frame('07_a', ['...Could be ANYONE.'], ['ANYONE'], () => flip(false));
frame('07_b', ['...Could be ANYONE.'], ['ANYONE'], () => flip(true));

function render(i) {
  window.T_NOW = 0.1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); F[Math.round(i)].fn(); ctx.restore();
  title(TITLE); capText(F[Math.round(i)].cap, F[Math.round(i)].stress);
  panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(0.1));
}
export const STORY = { one: () => F[0].fn(), thumbs, marker, watch: () => F.find(f => f.name === '04').fn(), zoom: zoomShot, flip };
const STANDALONE = new URLSearchParams(location.search).has('story');
if (STANDALONE) { window.render = render; window.TEXTS = () => []; window.DUR = 3; window.NAMES = F.map(f => f.name); }
if (STANDALONE) (async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  render(0); window.READY = true;
})();
