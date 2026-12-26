/* REVIEW: t=1.61s hearts covered 12:00 boarding pass -> raised hearts to y=990, shortened ticket subtext to PM, moved arm outward; t=3.41s 4:00 AM clock clipped by left edge -> shifted bedside table/clock right to x=138 and bed to x=560; t=4.71s & t=10.59s parked plane tail stuck out of HER head -> centered outside plane at x=535 between characters; t=5.65s & t=6.65s COFFEE & CO. awning overlapped subtitles -> lowered kiosk awning to y=750..875 and shutter to y=875..1360; t=9.83s CHECK #9 badge covered FLT 402 row on departure board -> moved badge to y=500, scaled/lowered board to y=1055, lowered floor to 1580 and HIM to 1835; t=11.32s GATE 12 sign overlapped subtitles and ticket touched HIM face -> lowered gateSign to y=885 and pulled ticket arm to x=124 */
const WORDS_DATA = WORDS_JSON_PLACEHOLDER;

// ===== BEATS: every time comes from the voice =====
const B = {
  noon: say('noon'),
  boyfriend: say('boyfriend'),
  he: say('he'),
  wakes: say('wakes'),
  four: say('four'),
  reach: say('reach'),
  six: say('six'),
  even: say('even'),
  coffee: say('coffee'),
  closed: say('closed'),
  perf1: say('perfect'),
  checks: say('checks'),
  board: say('board'),
  nine: say('nine'),
  times: say('times'),
  gate12: say('gate', 1),
  moved: say('moved'),
  then: say('then'),
  buzzes: say('buzzes'),
  flight2: say('flight', 1),
  delayed: say('delayed'),
  hours: say('hours'),
  now: say('now'),
  live: say('live'),
  perf2: say('perfect', 1),
  blink: say('blink'),
  he4: say('he', 3),
  pillow: say('pillow'),
  shares: say('shares'),
  muffin: say('muffin'),
  worth: say('worth'),
  end: 22.93
};

// ===== CAST & TRAVEL GEAR =====
function backpackStrap() {
  [-1, 1].forEach(d => {
    box(d * 60 - 13, -104, 26, 76, 10, '#5e7a48', 5);
    line([[d * 34, -118], [d * 40, -40], [d * 56, 22]], 13, '#4f683c');
    line([[d * 34, -118], [d * 40, -40], [d * 56, 22]], 5, '#739458');
  });
  box(-42, -52, 84, 14, 5, '#4f683c', 4);
  box(-12, -54, 24, 18, 4, '#23202a', 4);
}
function neckPillowCollar(s = 1) {
  at(0, -118, s, () => {
    ctx.fillStyle = '#ffd04a';
    ctx.beginPath();
    ctx.moveTo(-58, -14);
    ctx.bezierCurveTo(-84, 14, -76, 50, -34, 48);
    ctx.bezierCurveTo(-18, 48, -16, 16, -34, 2);
    ctx.bezierCurveTo(-36, -12, 36, -12, 34, 2);
    ctx.bezierCurveTo(16, 16, 18, 48, 34, 48);
    ctx.bezierCurveTo(76, 50, 84, 14, 58, -14);
    ctx.quadraticCurveTo(0, -32, -58, -14);
    ctx.closePath();
    ctx.fill(); ink(6.5); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-44, 22, 16, 1.8, 3.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(44, 22, 16, -0.5, 1.3); ctx.stroke();
  });
}
function neckPillowProp(s = 1) {
  at(0, 0, s, () => {
    ctx.fillStyle = '#ffd04a';
    ctx.beginPath();
    ctx.arc(0, 0, 56, Math.PI * 0.85, Math.PI * 2.15);
    ctx.arc(0, 8, 22, Math.PI * 2.15, Math.PI * 0.85, true);
    ctx.closePath();
    ctx.fill(); ink(6); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, -4, 38, Math.PI * 1.15, Math.PI * 1.75); ctx.stroke();
  });
}
const HIM_TRIP = { ...HIM, onBody: () => { backpackStrap(); neckPillowCollar(); } };
const HIM_PACK = { ...HIM, onBody: () => { backpackStrap(); } };
const HER_SLEEP = { ...HER_BED, expr: 'sleep' };

// ===== SHARED PROPS =====
function plane(x, y, s, rot = 0, col = '#ffffff', stripe = '#2a8fb0') {
  at(x, y, s, () => {
    poly([[-96, -10], [-140, -74], [-104, -74], [-42, -14]], stripe, 6);
    poly([[-22, -4], [38, -4], [-18, -56], [-46, -56]], '#d5e2f0', 6);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-110, 14);
    ctx.quadraticCurveTo(-118, -20, -40, -24);
    ctx.lineTo(86, -24);
    ctx.quadraticCurveTo(148, -22, 152, 6);
    ctx.quadraticCurveTo(144, 24, 90, 24);
    ctx.lineTo(-78, 24);
    ctx.closePath();
    ctx.fill(); ink(7); ctx.stroke();
    line([[-94, 4], [116, 4]], 8, stripe);
    poly([[84, -18], [122, -14], [134, 0], [84, 0]], '#8fe0ff', 5);
    for (let i = 0; i < 6; i++) disc(-52 + i * 24, -7, 6, '#8fe0ff', 3.5);
    poly([[-14, 10], [42, 10], [-20, 62], [-50, 62]], '#e5eef5', 6);
    box(-10, 18, 34, 20, 8, '#5a6270', 5);
  }, rot);
}
function suitcase(x, g, s, col = '#3b9ec4', rot = 0) {
  at(x, g, s, () => {
    oval(0, 2, 74, 12, 'rgba(10,8,16,0.22)', 0);
    line([[-26, -182], [-26, -282], [26, -282], [26, -182]], 10, '#141216');
    line([[-26, -182], [-26, -282], [26, -282], [26, -182]], 5, '#cfd6de');
    [-40, 40].forEach(wx => disc(wx, -12, 13, '#23202a', 5));
    box(-62, -190, 124, 174, 22, col, 7);
    [-26, 0, 26].forEach(lx => line([[lx, -162], [lx, -42]], 5, 'rgba(20,18,22,0.25)'));
    box(-26, -138, 52, 26, 6, '#f5efe2', 5);
  }, rot);
}
function boardingPass(s = 1, txt = '12:00', sub = 'GATE 12', flip = 1) {
  at(0, 0, s, () => {
    ctx.scale(flip, 1);
    box(-58, -94, 116, 76, 10, '#f7f1de', 6);
    box(-58, -94, 116, 24, 8, '#2a8fb0', 5);
    word(txt, 0, -48, 25, '#141216');
    word(sub, 0, -24, 17, '#d7283a');
    for (let i = 0; i < 6; i++) line([[-40 + i * 16, -82], [-40 + i * 16, -74]], 4, '#ffffff');
  });
}
function coffeeCup(s = 1, upsideDown = false) {
  at(0, 0, s, () => {
    if (upsideDown) ctx.rotate(Math.PI - 0.14);
    poly([[-26, -64], [26, -64], [18, 12], [-18, 12]], '#f5efe2', 5);
    poly([[-23, -38], [23, -38], [20, -10], [-20, -10]], '#c98d56', 4);
    box(-30, -76, 60, 14, 6, '#ffffff', 5);
    box(-22, -84, 44, 10, 4, '#ffffff', 4);
  });
}
function flashlightProp(s = 1) {
  at(0, 0, s, () => {
    box(-44, -14, 68, 28, 7, '#d7283a', 6);
    poly([[20, -18], [52, -28], [52, 28], [20, 18]], '#cfd6de', 6);
    box(-10, -18, 18, 8, 3, '#23202a', 4);
  });
}
function binocularsProp(s = 1, rot = 0) {
  at(0, 0, s, () => {
    box(-48, -22, 34, 44, 10, '#2c3442', 6);
    box(14, -22, 34, 44, 10, '#2c3442', 6);
    box(-18, -10, 36, 18, 5, '#4c576b', 5);
    disc(-31, 0, 11, '#8fe0ff', 4);
    disc(31, 0, 11, '#8fe0ff', 4);
  }, rot);
}
function gateSign(x, y, s, txt = 'GATE 12', lit = true, fairyT = -1) {
  at(x, y, s, () => {
    [-110, 110].forEach(px => box(px - 8, -360, 16, 300, 4, '#2f3a4d', 6));
    box(-186, -68, 372, 136, 18, '#17263d', 8);
    box(-168, -50, 336, 100, 10, lit ? '#ffdc6b' : '#4a5568', 6);
    word(txt, 0, 2, 66, '#141216');
    if (fairyT >= 0) {
      ctx.strokeStyle = '#141216'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-180, -48); ctx.quadraticCurveTo(0, -14, 180, -48); ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const u = i / 8, lx = lerp(-160, 160, u), ly = -46 + Math.sin(u * Math.PI) * 18;
        const glow = 0.7 + 0.3 * Math.sin(fairyT * 5 + i);
        drawRadialGlow(lx, ly, 24 * glow, 'rgba(255,230,130,0.65)', 'rgba(255,230,130,0)');
        disc(lx, ly, 8, ['#ffe28a', '#ff8fa0', '#8fe0ff'][i % 3], 3);
      }
    }
  });
}
function gateRow(x, g, s, count = 3, col = '#2a5a8a') {
  at(x, g, s, () => {
    const w = count * 136;
    oval(0, 2, w * 0.56, 14, 'rgba(10,8,16,0.22)', 0);
    [-w / 2 + 44, w / 2 - 44].forEach(lx => {
      box(lx - 10, -82, 20, 82, 4, '#4c576b', 6);
      box(lx - 24, -12, 48, 12, 4, '#2f3a4d', 5);
    });
    box(-w / 2 + 12, -88, w - 24, 18, 6, '#394559', 6);
    for (let i = 0; i < count; i++) {
      const cx = -w / 2 + 68 + i * 136;
      box(cx - 56, -214, 112, 124, 24, col, 7);
      box(cx - 60, -104, 120, 32, 14, col, 7);
      box(cx - 42, -196, 84, 26, 10, 'rgba(255,255,255,0.14)', 0);
    }
    [-w / 2 + 6, w / 2 - 6].forEach(ax => box(ax - 8, -142, 16, 62, 6, '#6e7b8f', 5));
  });
}
function gatePodium(x, g, s, plant = false) {
  at(x, g, s, () => {
    oval(0, 2, 116, 14, 'rgba(10,8,16,0.24)', 0);
    box(-96, -264, 192, 264, 10, '#36587a', 7);
    box(-80, -214, 160, 180, 6, '#27435e', 5);
    box(-110, -284, 220, 28, 8, '#cfd6de', 7);
    box(-52, -238, 104, 34, 6, '#ffdc6b', 5);
    word('GATE 12', 0, -220, 20, '#141216');
    box(36, -310, 44, 26, 6, '#23202a', 5);
    disc(58, -298, 6, '#7bea8a', 0);
    if (plant) {
      at(-44, -284, 1, () => {
        poly([[-28, -54], [28, -54], [20, 0], [-20, 0]], '#c96f4a', 5);
        box(-32, -62, 64, 14, 5, '#d97f58', 5);
        [-22, 0, 22].forEach((dx, i) => {
          ctx.fillStyle = i % 2 ? '#59984d' : '#437c3a';
          ctx.beginPath(); ctx.ellipse(dx, -92 - (1 - Math.abs(i - 1)) * 12, 16, 36, dx * 0.025, 0, 7); ctx.fill(); ink(5); ctx.stroke();
        });
      });
    }
  });
}
function terminalBg(t, mode = 'predawn') {
  const skyMap = {
    predawn: [[0, '#131936'], [0.45, '#2b3260'], [0.85, '#594e7c'], [1, '#856588']],
    dawn: [[0, '#3e628c'], [0.5, '#8ab3cc'], [1, '#f4d9be']],
    noon: [[0, '#2c72b5'], [0.5, '#7bc0e6'], [1, '#e8f5ee']],
    sunset: [[0, '#241a4d'], [0.35, '#7a3270'], [0.65, '#e56a62'], [1, '#ffb46c']]
  };
  fillSky(skyMap[mode] || skyMap.predawn);
  if (mode === 'predawn') drawStars(t, 0.8);
  if (mode === 'sunset') drawSun(t, 820, 860, 84, '#ffeab0', 'rgba(255,180,100,0.55)');
  if (mode === 'noon') drawClouds(t, 'rgba(255,255,255,0.75)', -110);

  // Tarmac & stationary parked plane in open central window bay
  ctx.fillStyle = mode === 'sunset' ? '#3a2d4c' : mode === 'noon' ? '#6a7a8c' : '#232b42';
  ctx.fillRect(-440, 1210, 1960, 340);
  if (mode === 'predawn') {
    for (let i = 0; i < 10; i++) {
      const bx = -220 + i * 165, on = Math.sin(t * 4 + i * 1.1) > 0.2;
      drawRadialGlow(bx, 1245, on ? 32 : 12, 'rgba(255,190,80,0.6)', 'rgba(255,190,80,0)');
      disc(bx, 1245, 7, on ? '#ffdc6b' : '#8a6d36', 0);
    }
  }
  plane(535, 1120, 0.72, 0, mode === 'predawn' ? '#c8d2e2' : '#f4f7fb', '#2a8fb0');

  // Glass window mullions & steel terminal roof frame
  ctx.fillStyle = mode === 'sunset' ? 'rgba(255,180,110,0.12)' : 'rgba(210,235,255,0.08)';
  ctx.fillRect(-440, 520, 1960, 860);
  ctx.strokeStyle = '#1f293a'; ctx.lineWidth = 14;
  ctx.beginPath();
  for (let x = -320; x <= 1400; x += 240) { ctx.moveTo(x, 520); ctx.lineTo(x, 1480); }
  ctx.moveTo(-440, 920); ctx.lineTo(1520, 920);
  ctx.stroke();

  // Ceiling beam & terminal floor
  box(-440, -320, 1960, 880, 0, mode === 'sunset' ? '#2c2238' : mode === 'noon' ? '#364d68' : '#1b2438', 7);
  for (let i = 0; i < 7; i++) line([[-300 + i * 280, 560], [-160 + i * 280, 320]], 12, '#141216');

  const floorCol = mode === 'sunset' ? '#8c7a78' : mode === 'noon' ? '#b8c3cf' : mode === 'dawn' ? '#8c99a8' : '#5e667c';
  ctx.fillStyle = floorCol; ctx.fillRect(-440, 1480, 1960, 920);
  box(-440, 1340, 1960, 146, 0, mode === 'sunset' ? '#4a3a52' : '#2d3a4f', 7);
  ctx.strokeStyle = 'rgba(20,18,22,0.14)'; ctx.lineWidth = 5;
  ctx.beginPath();
  [1560, 1680, 1840].forEach(y => { ctx.moveTo(-440, y); ctx.lineTo(1520, y); });
  for (let i = 0; i < 12; i++) { const tx = -360 + i * 180; ctx.moveTo(tx, 1480); ctx.lineTo(tx - 160, 2260); }
  ctx.stroke();
  line([[-440, 1480], [1520, 1480]], 8, '#141216');
  if (mode === 'sunset' || mode === 'noon') {
    const beamCol = mode === 'sunset' ? 'rgba(255,205,120,0.14)' : 'rgba(255,255,245,0.16)';
    poly([[80, 560], [340, 560], [740, 1920], [360, 1920]], beamCol, 0);
    poly([[580, 560], [860, 560], [1260, 1920], [860, 1920]], beamCol, 0);
  }
}
function kioskBg(t, shutU) {
  drawRoom(t, { wall: '#4d6d6a', panel: '#3d2822', rail: '#8f6246', floor: '#7d838e', floorY: 1480, glow: 'rgba(255,210,160,0.22)' });
  // Kiosk structural surround & header (placed below subtitle band)
  box(190, 750, 820, 730, 16, '#5c3c29', 9);
  box(225, 875, 750, 485, 8, '#231b1a', 8);
  // Dark unlit cafe interior behind the rolling shutter
  box(265, 1180, 150, 170, 8, '#382a26', 5);
  box(520, 1210, 230, 140, 14, '#3e4752', 5);
  oval(340, 1175, 58, 42, '#4a5661', 4);
  // Lowering corrugated steel security shutter
  const shutH = Math.max(40, lerp(240, 485, shutU));
  box(225, 875, 750, shutH, 6, '#7a8492', 8);
  ctx.strokeStyle = '#4e5664'; ctx.lineWidth = 5;
  ctx.beginPath();
  for (let sy = 908; sy < 875 + shutH - 14; sy += 32) { ctx.moveTo(230, sy); ctx.lineTo(970, sy); }
  ctx.stroke();
  box(225, 875 + shutH - 22, 750, 24, 4, '#586272', 7);
  // Espresso Kiosk Awning Banner
  box(165, 750, 870, 125, 14, '#3b5b52', 8);
  word('COFFEE & CO.', 600, 814, 56, '#f3ead8');
  // Counter Base
  box(185, 1356, 830, 28, 8, '#cfd6de', 8);
  box(200, 1384, 800, 120, 6, '#6e4730', 8);
}
function depBoard(t, rowFlash = 0, cx = 540, cy = 1055, s = 0.88) {
  at(cx, cy, s, () => {
    box(-430, -210, 860, 420, 18, '#1b263b', 9);
    box(-404, -184, 808, 368, 10, '#0e1624', 6);
    word('DEPARTURES', -240, -142, 38, '#ffdc6b');
    word('FLT', -44, -142, 26, '#8796a3');
    word('GATE', 72, -142, 26, '#8796a3');
    word('TIME', 202, -142, 26, '#8796a3');
    word('STATUS', 330, -142, 26, '#8796a3');
    const rows = [
      ['402', '12', '12:00', 'ON TIME', '#7bea8a'],
      ['518', '07', '12:45', 'ON TIME', '#7bea8a'],
      ['604', '19', '1:10', 'ON TIME', '#7bea8a']
    ];
    rows.forEach(([flt, gt, tm, st, col], i) => {
      const ry = -62 + i * 94;
      box(-384, ry - 36, 768, 74, 8, i === 0 && rowFlash > 0.05 ? `rgba(255,201,74,${0.28 * rowFlash})` : '#162236', i === 0 ? 5 : 3);
      if (i === 0 && rowFlash > 0.05) {
        ctx.strokeStyle = '#ffdc6b'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.roundRect(-384, ry - 36, 768, 74, 8); ctx.stroke();
      }
      word('FLT ' + flt, -240, ry + 2, 42, '#f3ead8');
      word(gt, 72, ry + 2, 44, i === 0 ? '#ffdc6b' : '#f3ead8');
      word(tm, 202, ry + 2, 38, '#f3ead8');
      word(st, 326, ry + 2, 28, col);
    });
  });
}

// ===== SCENES: PART 1 (0.00 -> 11.58 s) =====
// 1. Explosive Hook: rockets in from both sides, jetliner overhead, 12:00 PM ticket
function s01(t) {
  const inU = easeOut3(rango(t, 0, 0.42)), lock = t >= B.noon;
  const hx = lerp(-240, 345, inU), gx = lerp(1320, 735, inU);
  const h1 = lock ? hop(t, 9.5, 32) : 0, h2 = lock ? hop(t, 9.5, 32, 0.65) : 0;
  W(() => {
    cam(t, 0, 0.65, 1.44, 1.07, 1320, shakeAt(t, B.noon, 0.36, 15));
    drawLand(t, DAYL, { sunX: 830, sunY: 690 });
    const pu = smooth(rango(t, 0.02, 1.8));
    plane(lerp(-180, 960, pu), lerp(810, 680, pu), 0.92, -0.09);
    if (t < 0.55) drawStreaks(t, 0.85 * (1 - inU), 1);
    drawByDepth([
      [1690, () => who(hx, 1690 - h1, 1.44, {
        ...HIM, expr: 'happy', lookX: 1, moving: !lock, walkPhase: t * 20,
        backArm: armTo('back', 112, lock ? -206 : -140),
        frontArm: armTo('front', -116, lock ? -185 : -70)
      })],
      [1691, () => who(gx, 1690 - h2, 1.44, {
        ...HER, facing: -1, expr: 'happy', lookX: 1, moving: !lock, walkPhase: t * 20 + 1.4,
        backArm: armTo('back', 128, lock ? -214 : -130),
        holdBack: () => boardingPass(0.96, '12:00', 'PM', -1),
        frontArm: armTo('front', -114, lock ? -185 : -70)
      })]
    ]);
    drawDust(345, 1696, rango(t, 0.34, 0.95), 1.05, '210,225,175');
    drawDust(735, 1696, rango(t, 0.34, 0.95), 1.05, '210,225,175');
    if (lock) { hearts(t, 540, 990, 5, 0.8); drawConfetti(t, B.noon); }
    drawNearGrass(t, DAYL.blade);
  });
}

// 2. 4:00 a.m. wake-up with blinding flashlight
function s02(t) {
  const beam = t >= B.four, walkU = easeOut3(rango(t, B.he - 0.12, B.four - 0.04));
  const himX = lerp(1240, 870, walkU), shock = beam ? pop(t, B.four, 0.25) : 0;
  W(() => {
    cam(t, B.he - 0.12, B.reach, 1.0, 1.09, 1280, shakeAt(t, B.four, 0.42, 16));
    bedroom(t, true);
    box(58, 1445, 160, 245, 10, '#6c472c', 8);
    W(() => {
      const vib = beam ? Math.sin(t * 50) * 4 * (1 - rango(t, B.four, B.four + 0.45)) : 0;
      ctx.translate(138 + vib, 1445 - (beam ? Math.abs(vib) * 2 : 0));
      alarmClock(0, 0, 0.52, '4:00', 'AM');
    });
    drawRadialGlow(138, 1405, beam ? 140 : 70, 'rgba(123,234,138,0.28)', 'rgba(123,234,138,0)');
    drawByDepth([
      [1690, () => bedSide(560, 1690, 0.80, t, [{
        ...HER_SLEEP,
        expr: beam ? 'shock' : 'sleep',
        lookX: beam ? 1 : 0,
        arm: beam ? [-82, -230, -28, -305] : [-55, -196, 20, -238]
      }], { cover: '#e2708a' })],
      [1720, () => who(himX, 1720, 1.30, {
        ...HIM_TRIP,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        moving: walkU < 1,
        walkPhase: t * 14,
        backArm: armTo('back', 124, -138, 12),
        holdBack: () => flashlightProp(0.95),
        frontArm: armTo('front', -76, -15)
      })]
    ]);
    if (!beam) zzz(t, 395, 1300, 1.15);
    if (beam) {
      drawRadialGlow(650, 1364, 180 * shock, 'rgba(255,245,165,0.6)', 'rgba(255,245,165,0)');
      const g = ctx.createLinearGradient(650, 1364, 265, 1450);
      g.addColorStop(0, 'rgba(255,248,175,0.68)');
      g.addColorStop(1, 'rgba(255,248,175,0.05)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(653, 1350);
      ctx.lineTo(265, 1240);
      ctx.lineTo(265, 1640);
      ctx.lineTo(653, 1380);
      ctx.closePath();
      ctx.fill();
    }
  });
}

// 3. Pre-dawn concourse: reaching Gate 12 by 6:00 a.m.
function s03(t) {
  const sixOn = t >= B.six, hU = easeOut3(rango(t, B.reach - 0.16, B.six + 0.02)), gU = easeOut3(rango(t, B.reach - 0.1, B.six + 0.14));
  const hx = lerp(120, 690, hU), gx = lerp(-120, 320, gU);
  W(() => {
    cam(t, B.reach - 0.16, B.even, 1.0, 1.07, 1250, shakeAt(t, B.six, 0.34, 11));
    terminalBg(t, 'predawn');
    // Wall clock showing 6:00 AM
    at(225, 790, 1, () => {
      if (sixOn) drawRadialGlow(0, 0, 135, 'rgba(255,220,107,0.45)', 'rgba(255,220,107,0)');
      disc(0, 0, 74, '#f7f1de', 8);
      line([[0, 0], [0, -48]], 7, '#141216');
      line([[0, 0], [0, 44]], 7, '#d7283a');
      disc(0, 0, 8, '#141216', 0);
      box(-74, 84, 148, 46, 12, sixOn ? '#ffdc6b' : '#23202a', 5);
      word('6:00 AM', 0, 108, 28, sixOn ? '#141216' : '#f3ead8');
    }, sixOn ? Math.sin(t * 24) * 0.04 * (1 - rango(t, B.six, B.six + 0.4)) : 0);
    gateSign(800, 745, 0.94, 'GATE 12', true);
    gateRow(315, 1525, 0.84, 3, '#284a70');
    gatePodium(895, 1570, 0.92);
    drawByDepth([
      [1688, () => suitcase(gx - 125, 1690, 0.95, '#e2708a', gU < 1 ? 0.14 : 0)],
      [1690, () => who(gx, 1690, 1.32, {
        ...HER, expr: sixOn ? 'sick' : 'dizzy', lookX: 1,
        moving: gU < 1, walkPhase: t * 8, bodyLean: 0.12,
        frontArm: armTo('front', -94, -4, 10),
        backArm: armTo('back', 34, -208, 22)
      })],
      [1708, () => suitcase(hx + 125, 1710, 0.95, '#3b9ec4', hU < 1 ? -0.14 : 0)],
      [1710, () => who(hx, 1710 - (sixOn ? hop(t, 9, 24) : 0), 1.32, {
        ...HIM_TRIP, expr: 'happy', lookX: 1,
        moving: hU < 1, walkPhase: t * 16,
        frontArm: armTo('front', -86, 4),
        backArm: armTo('back', 112, -205, 14)
      })]
    ]);
    drawDust(gx - 110, 1696, rango(t, B.six - 0.1, B.six + 0.4), 0.7, '160,170,190');
  });
}

// 4. Even the coffee shop is closed
function s04(t) {
  const closed = t >= B.closed, walkU = easeOut3(rango(t, B.even - 0.1, B.coffee + 0.52));
  const shutU = rango(t, B.even + 0.15, B.closed), gx = lerp(170, 415, walkU);
  const swing = closed ? Math.sin((t - B.closed) * 14) * 0.18 * Math.exp(-(t - B.closed) * 3.5) : 0;
  W(() => {
    cam(t, B.even - 0.1, B.perf1, 1.02, 1.12, 1210, shakeAt(t, B.closed, 0.42, 16));
    kioskBg(t, shutU);
    drawByDepth([
      [1710, () => who(gx, 1710, 1.40, {
        ...(closed ? dead(HER) : { ...HER, expr: 'dizzy', sweat: 1 }),
        lookX: 1, moving: walkU < 1, walkPhase: t * 9,
        bodyLean: closed ? 0.14 : 0.08,
        backArm: armTo('back', 108, closed ? -168 : -138, 12),
        holdBack: closed ? null : () => coffeeCup(0.95, false),
        frontArm: armTo('front', -82, closed ? 12 : -22),
        holdFront: closed ? () => coffeeCup(0.95, true) : null
      })]
    ]);
    // Swinging CLOSED sign slamming onto the steel shutter
    if (closed) {
      const sU = pop(t, B.closed, 0.25);
      at(755, 1105, sU, () => {
        line([[0, -140], [-70, -64], [0, -140], [70, -64]], 6, '#141216');
        box(-145, -66, 290, 118, 16, '#d7283a', 8);
        word('CLOSED', 0, -6, 60, '#ffffff');
        box(-105, 58, 210, 52, 12, '#f7f1de', 6);
        word('OPENS 7 AM', 0, 84, 28, '#141216');
      }, swing);
      drawDust(580, 1365, rango(t, B.closed, B.closed + 0.45), 1.0, '180,190,205');
    }
  });
}

// 5. "Perfect." (COVER SCENE: big deadpan face below y=700, empty cup upside down)
function s05(t) {
  const dropU = posMod(Math.max(0, t - B.perf1 - 0.12) * 1.15, 1);
  W(() => {
    cam(t, B.perf1 - 0.11, B.checks, 1.0, 1.08, 1140);
    fillSky([[0, '#222f4a'], [0.5, '#3b4b6b'], [1, '#68718a']]);
    ctx.strokeStyle = '#192235'; ctx.lineWidth = 14;
    ctx.beginPath(); [160, 540, 920].forEach(x => { ctx.moveTo(x, 0); ctx.lineTo(x, 1480); }); ctx.stroke();
    // Tiny blurred silhouette of HIM pacing cheerfully in the distant background
    W(() => {
      ctx.globalAlpha = 0.42;
      who(835 + Math.sin(t * 4.5) * 85, 1380, 0.56, { ...HIM_TRIP, expr: 'happy', moving: true, walkPhase: t * 14, facing: Math.cos(t * 4.5) > 0 ? 1 : -1 });
    });
    // Seat headrest & deadpan HER close-up
    box(250, 1170, 540, 560, 54, '#244a75', 9);
    seat(520, 1520, 2.02, {
      ...dead(HER),
      blink: 0,
      backArm: armTo('back', 124, -66, 14),
      holdBack: () => coffeeCup(0.95, true),
      frontArm: armTo('front', -94, -8)
    });
    // One lonely coffee droplet falling slowly from the upside-down cup
    if (t > B.perf1 + 0.12) {
      const dx = 770, dy = 1468 + dropU * 230;
      ctx.fillStyle = '#5a321d';
      ctx.beginPath(); ctx.moveTo(dx, dy - 18); ctx.quadraticCurveTo(dx + 14, dy + 6, dx, dy + 16); ctx.quadraticCurveTo(dx - 14, dy + 6, dx, dy - 18); ctx.fill();
      ink(4); ctx.stroke();
    }
    box(-200, 1650, 1480, 600, 0, '#182438', 9);
  });
}

// 6. He checks the board nine times
function s06(t) {
  const cU = rango(t, B.checks - 0.05, B.nine + 0.08);
  const n = Math.min(9, 1 + Math.floor(cU * 8.99));
  const stepFrac = posMod(cU * 8.99, 1);
  const hopCheck = n < 9 ? Math.sin(stepFrac * Math.PI) * 26 : 0;
  const xPos = n === 9 ? 540 : 540 + Math.sin(n * 2.15) * 185;
  const binocUp = n < 9 && n % 2 === 1;
  const rowGlow = n === 9 ? 1 : 1 - stepFrac;
  W(() => {
    cam(t, B.checks - 0.12, B.gate12, 1.0, 1.07, 1220, shakeAt(t, B.nine, 0.32, 12));
    fillSky([[0, '#121a2d'], [0.6, '#1f2d47'], [1, '#2f3d58']]);
    for (let i = 0; i < 6; i++) line([[-200 + i * 280, 0], [100 + i * 280, 560]], 16, '#141216');
    ctx.fillStyle = '#5c667a'; ctx.fillRect(-440, 1580, 1960, 860);
    line([[-440, 1580], [1520, 1580]], 8, '#141216');
    depBoard(t, rowGlow, 540, 1055, 0.88);
    drawByDepth([
      [1835, () => who(xPos, 1835 - hopCheck, 1.20, {
        ...HIM_TRIP,
        facing: n === 9 ? 1 : (n % 2 ? 1 : -1),
        expr: n >= 7 ? 'shock' : 'happy',
        lookY: -1,
        sweat: n >= 5 ? 1 : 0,
        moving: n < 9 && stepFrac < 0.7,
        walkPhase: t * 19,
        frontArm: armTo('front', binocUp ? -42 : -68, binocUp ? -206 : -146, 18),
        holdFront: () => binocularsProp(0.95),
        backArm: armTo('back', 102, -112),
        holdBack: () => boardingPass(0.85, '12:00', 'GATE 12', n === 9 ? 1 : (n % 2 ? 1 : -1))
      })]
    ]);
    // Foreground airport stanchion rope
    [-40, 540, 1120].forEach(px => box(px - 14, 1875, 28, 160, 8, '#23202a', 6));
    ctx.strokeStyle = '#d7283a'; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.moveTo(-40, 1903); ctx.quadraticCurveTo(250, 1953, 540, 1903); ctx.quadraticCurveTo(830, 1953, 1120, 1903); ctx.stroke();
  });
  drawBadgeBox(540, 500, [{
    text: `CHECK #${n}`,
    font: "800 74px 'Figtree', sans-serif",
    size: 74,
    color: n === 9 ? '#ffc94a' : '#ffffff'
  }], {
    bg: n === 9 ? '#2b1922' : '#14202b',
    stroke: n === 9 ? '#ff6a5a' : '#ffc94a',
    shadow: true,
    minW: 360,
    padY: 18,
    scale: 1 + (n === 9 ? 0.08 * pop(t, B.nine, 0.25) : 0.06 * (1 - stepFrac))
  });
}

// 7. Gate twelve has not moved (ends at 11.58 s for Part 2 fade)
function s07(t) {
  const slap = smooth(rango(t, B.moved - 0.18, B.moved)), done = t >= B.moved;
  const himArm = (() => {
    const a = armTo('back', 124, -162, 16), b = reachTo(790, 1715, 1.34, -1, 'back', 655, 1435, -24);
    return { sx: lerp(a.sx, b.sx, slap), sy: lerp(a.sy, b.sy, slap), ex: lerp(a.ex, b.ex, slap), ey: lerp(a.ey, b.ey, slap), wx: lerp(a.wx, b.wx, slap), wy: lerp(a.wy, b.wy, slap) };
  })();
  W(() => {
    cam(t, B.gate12 - 0.12, 11.58, 1.0, 1.08, 1250, shakeAt(t, B.moved, 0.34, 11));
    terminalBg(t, 'dawn');
    gateSign(540, 885, 1.0, 'GATE 12', true);
    if (done) drawRadialGlow(540, 885, 290 * (1 - rango(t, B.moved, B.moved + 0.45)), 'rgba(255,220,107,0.55)', 'rgba(255,220,107,0)');
    drawByDepth([
      [1685, () => gatePodium(630, 1690, 0.96)],
      [1705, () => suitcase(285, 1715, 1.06, '#e2708a')],
      [1710, () => who(290, 1715, 1.34, {
        ...dead(HER),
        lookX: 1,
        kneeBend: 0.72,
        frontArm: armTo('front', -24, -168, 22),
        backArm: armTo('back', 76, 12)
      })],
      [1715, () => who(790, 1715, 1.34, {
        ...HIM_TRIP,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        backArm: himArm,
        holdBack: () => boardingPass(0.92, 'GATE', '12', -1),
        frontArm: armTo('front', -84, -18)
      })]
    ]);
    if (done) drawDust(655, 1435, rango(t, B.moved, B.moved + 0.4), 0.55, '240,235,220');
  });
}

const CUTS1 = [
  [0, s01],
  [B.he - 0.12, s02],
  [B.reach - 0.17, s03],
  [B.even - 0.07, s04],
  [B.perf1 - 0.11, s05],
  [B.checks - 0.12, s06],
  [B.gate12 - 0.10, s07]
];
const SCENES = CUTS1.map(([start, fn], i) => ({
  start,
  end: CUTS1[i + 1] ? CUTS1[i + 1][0] + 0.32 : 11.58,
  fade: i === 0 ? 0 : 0.08,
  fn,
  cover: fn === s05
}));
const FLASHES = [
  [B.noon, 0.22, 0.24],
  [B.four, 0.30, 0.42],
  [B.closed, 0.22, 0.24],
  [B.nine, 0.20, 0.18],
  [B.moved, 0.20, 0.18]
];

// ===== PART 2 =====
/* REVIEW: t=14.94s, 15.92s HER looked like a detached head resting on bench without a clear body connection -> added visible plush pillow, connected hoodie shoulder into blanket with folded white cuff and resting arm; t=16.59s, 17.16s sarcastic thumbs-up in s10 was hidden behind her thick hair -> shifted backArm outward to wx=148, wy=-125 so thumb is unmistakable in open window; t=19.74s, 21.25s muffin price tag was mirrored backwards (ee.41$) by HIM's facing:-1 and dangled between legs at 19.74s -> added flipText to muffinHalf to un-mirror tag and delayed muffin pull to B.shares smoothly from bakery bag */

const thumbUp = () => {
  ctx.fillStyle = '#f8d4ad';
  ctx.beginPath();
  ctx.roundRect(-10, -48, 20, 46, 10);
  ctx.fill(); ink(5.5); ctx.stroke();
};

const eyeMask = () => {
  box(-86, -84, 172, 48, 22, '#e2708a', 6.5);
  box(-68, -76, 56, 32, 14, '#f7b2c4', 4);
  box(12, -76, 56, 32, 14, '#f7b2c4', 4);
  line([[-96, -54], [-86, -58]], 6, '#141216');
  line([[86, -58], [96, -54]], 6, '#141216');
};

const wideEyes = () => {
  [-29, 29].forEach(ex => {
    oval(ex, 2, 17, 19, '#ffffff', 5.5);
    oval(ex, 2, 8.5, 10.5, '#141216', 0);
    disc(ex - 3, -3, 3.5, '#ffffff', 0);
  });
};

function wateringCan(s = 1, rot = 0) {
  at(0, 0, s, () => {
    line([[-26, -34], [-52, -34], [-52, 10], [-26, 10]], 11, '#141216');
    line([[-26, -34], [-52, -34], [-52, 10], [-26, 10]], 5, '#76c4a8');
    box(-30, -40, 62, 56, 10, '#76c4a8', 6);
    poly([[28, -4], [76, -36], [84, -22], [32, 12]], '#76c4a8', 6);
    poly([[74, -42], [90, -46], [94, -18], [78, -16]], '#ffdc6b', 5);
  }, rot);
}

function bakeryBag(x, g, s) {
  at(x, g, s, () => {
    oval(0, 2, 60, 10, 'rgba(10,8,16,0.2)', 0);
    poly([[-46, -118], [46, -118], [52, 0], [-52, 0]], '#c9935b', 6);
    poly([[-46, -118], [-22, -138], [0, -118], [24, -138], [46, -118]], '#b57f47', 6);
    box(-34, -76, 68, 36, 6, '#f7f1de', 4);
    word('CAFE', 0, -58, 20, '#6e3f24');
  });
}

function muffinHalf(s = 1, side = 1, tag = true, tagRot = 0, flipText = 1) {
  at(0, 0, s, () => {
    ctx.scale(side, 1);
    poly([[-34, -10], [28, -10], [22, 34], [-26, 34]], '#d98c4a', 5.5);
    line([[-12, -10], [-10, 34]], 4, '#b86c32');
    line([[8, -10], [6, 34]], 4, '#b86c32');
    ctx.fillStyle = '#e59f4d';
    ctx.beginPath();
    ctx.moveTo(-40, -8);
    ctx.quadraticCurveTo(-44, -54, 0, -58);
    ctx.quadraticCurveTo(36, -54, 34, -8);
    ctx.closePath();
    ctx.fill(); ink(5.5); ctx.stroke();
    [[-16, -34], [10, -38], [-2, -22], [18, -20]].forEach(([cx, cy]) => disc(cx, cy, 4.5, '#4c2c1d', 0));
    if (tag) {
      ctx.save();
      ctx.translate(-26, 16);
      ctx.rotate(tagRot);
      line([[0, 0], [0, 34]], 4, '#141216');
      ctx.save();
      ctx.scale(side * flipText, 1);
      box(-38, 34, 76, 36, 7, '#f7f1de', 5);
      word('$14.99', 0, 52, 20, '#d7283a');
      ctx.restore();
      ctx.restore();
    }
  });
}

function benchLegs(x, ySeat, yFloor, dir = 1) {
  [-26, 26].forEach(dx => {
    const kx = x + dx + dir * 24;
    line([[x + dx, ySeat - 4], [kx, ySeat + 14], [kx - dir * 4, yFloor - 14]], 20, '#141216');
    oval(kx - dir * 2, yFloor - 6, 17, 21, '#141216', 0);
  });
}

function starGleam(x, y, r, col = '#ffdc6b') {
  at(x, y, 1, () => {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4, rad = i % 2 ? r * 0.28 : r;
      i ? ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad) : ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill(); ink(4); ctx.stroke();
  });
}

// ===== SCENES: PART 2 (11.28 -> 23.08 s) =====
// 8. Phone buzzes + Flight delayed six more hours
function s08(t) {
  const inU = easeOut3(rango(t, 11.28, 11.62));
  const buzzed = t >= B.buzzes;
  const delayed = t >= B.delayed;
  const buzzSh = buzzed && !delayed ? Math.sin(t * 78) * 14 * (1 - rango(t, B.buzzes, B.buzzes + 0.52)) : 0;
  const phoneY = lerp(1520, 1185, inU) + Math.abs(buzzSh) * 0.35;
  const phoneRot = delayed ? 0.02 : buzzSh * 0.005;
  const delPop = delayed ? pop(t, B.delayed, 0.26) : 0;

  W(() => {
    cam(t, B.delayed - 0.08, B.now, 1.0, delayed ? 1.11 : 1.04, 1180, shakeAt(t, B.delayed, 0.42, 16));
    drawBurst(t, delayed ? '#b5384a' : '#3b698a', delayed ? '#cb485b' : '#4a7b9d', 540, 1185);
    if (buzzed && !delayed) {
      const waveU = posMod((t - B.buzzes) * 2.8, 1);
      [-1, 1].forEach(d => {
        for (let i = 0; i < 2; i++) {
          const r = 310 + i * 52 + waveU * 60;
          ctx.strokeStyle = `rgba(255,220,107,${0.85 * (1 - waveU)})`;
          ctx.lineWidth = 14;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(540, 1185, r, d > 0 ? -0.42 : Math.PI - 0.42, d > 0 ? 0.42 : Math.PI + 0.42);
          ctx.stroke();
        }
      });
    }
    phone(540 + buzzSh, phoneY, 1.28, phoneRot, () => {
      ctx.fillStyle = delayed ? '#2a1622' : '#1b2740';
      ctx.fillRect(0, 0, 388, 828);
      word('11:15 AM', 194, 118, 56, '#f3ead8');
      word('AIRPORT EXPRESS', 194, 174, 24, '#8796a3');

      if (buzzed) {
        const aU = pop(t, B.buzzes, 0.22);
        at(194, 260, aU, () => {
          box(-168, -42, 336, 84, 20, delayed ? '#d7283a' : '#ffdc6b', 5);
          word(delayed ? 'FLIGHT UPDATE' : 'AIRLINE ALERT!', 0, 2, 30, delayed ? '#ffffff' : '#141216');
        });
      }

      // Main Flight Status Card
      box(22, 330, 344, 444, 28, '#f5efe2', 6);
      word('FLIGHT 402  •  GATE 12', 194, 376, 26, '#4c576b');
      line([[46, 408], [342, 408]], 4, '#d9d0c0');

      if (!delayed) {
        plane(194, 488, 0.72, -0.05, '#ffffff', '#2a8fb0');
        word('DEP: 12:00 PM', 194, 578, 38, '#141216');
        box(74, 636, 240, 74, 24, '#7bea8a', 5);
        word('ON TIME', 194, 675, 36, '#141216');
      } else {
        plane(194, 482, 0.70, 0.36, '#f7f1de', '#d7283a');
        word('12:00 PM', 194, 558, 30, '#8796a3');
        line([[112, 558], [276, 558]], 5, '#d7283a');
        at(194, 646, delPop, () => {
          box(-152, -52, 304, 104, 22, '#d7283a', 6);
          word('DELAYED +6 HRS', 0, -18, 31, '#ffffff');
          word('NEW: 6:00 PM', 0, 22, 30, '#ffdc6b');
        });
      }
    }, '#1b2740');
  });
}

// 9. Now you live at gate twelve
function s09(t) {
  const live = t >= B.live;
  const matU = live ? pop(t, B.live, 0.28) : 0;
  const tilt = Math.sin(t * 7) * 0.06;
  W(() => {
    cam(t, B.now - 0.11, B.perf2, 1.0, 1.07, 1230, shakeAt(t, B.live, 0.34, 11));
    terminalBg(t, 'noon');
    gateSign(540, 845, 0.94, 'GATE 12', true, live ? t : -1);

    drawByDepth([
      [1580, () => {
        // Cozy floor lamp beside the gate bench
        at(965, 1585, 1, () => {
          oval(0, 2, 52, 10, 'rgba(10,8,16,0.22)', 0);
          box(-44, -18, 88, 18, 8, '#5c3c24', 6);
          box(-10, -410, 20, 396, 4, '#6e492e', 6);
          if (live) drawRadialGlow(0, -440, 230, 'rgba(255,226,140,0.48)', 'rgba(255,226,140,0)');
          poly([[-50, -505], [50, -505], [78, -415], [-78, -415]], live ? '#ffe694' : '#d5ccb8', 7);
        });
      }],
      [1625, () => {
        // Open pink suitcase turned into a bedside dresser
        at(135, 1625, 0.96, () => {
          oval(0, 2, 82, 12, 'rgba(10,8,16,0.2)', 0);
          box(-76, -110, 152, 110, 16, '#e2708a', 7);
          poly([[-76, -110], [-92, -210], [60, -210], [76, -110]], '#c9566f', 7);
          box(-54, -92, 108, 22, 8, '#a5dccb', 5);
          box(-50, -68, 100, 22, 8, '#ffdc6b', 5);
        });
      }],
      [1650, () => gatePodium(890, 1650, 0.92, true)],
      [1680, () => gateRow(375, 1680, 1.0, 3, '#2a5a8a')],
      [1690, () => {
        // HER comfortably grounded and curled across bench with pillow, shoulder and blanket
        at(380, 1572, 1.0, () => {
          // 1. Cozy white pillow supporting head
          oval(-145, -35, 78, 44, '#ffffff', 7, -0.08);
          oval(-145, -35, 62, 30, '#f0ede6', 0, -0.08);

          // 2. Head resting on pillow
          W(() => {
            ctx.translate(-130, -50);
            ctx.scale(1.06, 1.06);
            ctx.rotate(-0.16);
            const hr = dead(HER);
            drawCuteHead(hr);
            hr.onHead();
          });

          // 3. Pink hoodie shoulder clearly connecting head into blanket
          poly([[-120, 18], [-120, -32], [-70, -38], [-60, 18]], '#e2708a', 6.5);

          // 4. White folded sheet cuff on travel blanket
          box(-74, -62, 22, 82, 8, '#f5efe2', 6);

          // 5. Pink blanket covering the rest of the bench with resting shoes
          ctx.fillStyle = '#c9566f';
          ctx.beginPath();
          ctx.moveTo(-64, 18);
          ctx.lineTo(-64, -54);
          ctx.quadraticCurveTo(30, -72, 110, -48);
          ctx.quadraticCurveTo(155, -82, 184, -44);
          ctx.lineTo(192, 18);
          ctx.closePath();
          ctx.fill(); ink(6.5); ctx.stroke();
          oval(205, -28, 16, 22, '#141216', 0, 0.3);
          oval(208, -2, 16, 22, '#141216', 0, 0.25);

          // 6. Arm resting on top of blanket
          drawCuteStickArm(-64, -28, -20, -8, 32, -22, HER.skinCol);
        });
      }],
      [1725, () => who(695, 1725, 1.28, {
        ...HIM_TRIP,
        expr: 'happy',
        lookX: 1,
        backArm: armTo('back', 110, -172, 18),
        holdBack: () => wateringCan(0.86, 0.38 + tilt),
        frontArm: armTo('front', -76, -12)
      })],
      [1785, () => {
        if (matU > 0.01) {
          at(430, 1795, matU, () => {
            oval(0, 6, 150, 34, 'rgba(10,8,16,0.2)', 0);
            poly([[-145, -32], [145, -32], [168, 36], [-168, 36]], '#c98d56', 7);
            poly([[-122, -20], [122, -20], [140, 24], [-140, 24]], '#a86b3a', 4);
            word('HOME', 0, 3, 38, '#2b1912');
          });
        }
      }]
    ]);

    // Water drops onto potted plant on podium
    for (let i = 0; i < 4; i++) {
      const u = posMod(t * 2.4 + i / 4, 1);
      disc(846 + i * 6, lerp(1285, 1345, u), 6, '#8fe0ff', 2.5);
    }
    if (live) drawDust(430, 1805, rango(t, B.live, B.live + 0.42), 0.72, '210,220,230');
  });
}

// 10. "Perfect." (2nd catchphrase callback: harsh blinding midday glare + clear sarcastic thumbs-up)
function s10(t) {
  const thU = pop(t, B.perf2, 0.22);
  W(() => {
    cam(t, B.perf2 - 0.10, 17.25, 1.03, 1.10, 1140);
    fillSky([[0, '#8ec3e6'], [0.55, '#cfe9f7'], [1, '#fff6df']]);
    ctx.strokeStyle = '#48627a'; ctx.lineWidth = 14;
    ctx.beginPath(); [160, 540, 920].forEach(x => { ctx.moveTo(x, 0); ctx.lineTo(x, 1480); }); ctx.stroke();
    // Tiny blurred HIM still energizing in the sunlit background
    W(() => {
      ctx.globalAlpha = 0.35;
      who(840, 1375, 0.56, { ...HIM_TRIP, expr: 'happy', facing: -1, armWave: 0.7 + Math.sin(t * 10) * 0.2 });
    });
    // Seat headrest
    box(250, 1170, 540, 560, 54, '#244a75', 9);
    const deadHer = dead(HER);
    seat(520, 1520, 2.02, {
      ...deadHer,
      blink: 0,
      onHead: () => { deadHer.onHead(); eyeMask(); },
      backArm: armTo('back', 148, lerp(-40, -125, thU), 18),
      holdBack: () => { if (thU > 0.1) thumbUp(); },
      frontArm: armTo('front', -86, -8)
    });
    // Blanket wrapped up to chest
    box(-200, 1585, 1480, 680, 0, '#c9566f', 9);
    box(-200, 1585, 1480, 64, 0, '#f5efe2', 7);
    // Harsh diagonal midday sunbeam glare
    poly([[40, 0], [340, 0], [920, 1920], [500, 1920]], 'rgba(255,252,230,0.22)', 0);
    poly([[520, 0], [860, 0], [1340, 1920], [980, 1920]], 'rgba(255,252,230,0.16)', 0);
  });
}

// 11. He does not even blink
function s11(t) {
  const ping = t >= B.blink;
  const gleamU = ping ? pop(t, B.blink, 0.24) : 0;
  const flyU = rango(t, B.blink, B.he4 - 0.1);
  const flyX = ping ? lerp(540, 1140, easeOut3(flyU)) : 540 + Math.sin((t - 17.25) * 8.5) * 140;
  const flyY = ping ? lerp(1185, 860, easeOut3(flyU)) : 1185 + Math.cos((t - 17.25) * 11) * 44;

  W(() => {
    cam(t, 17.25, B.he4 - 0.11, 1.0, 1.08, 1150);
    fillSky([[0, '#8d5362'], [0.55, '#d68a63'], [1, '#f7c188']]);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = 'rgba(255,240,210,0.12)';
      ctx.fillRect(-160 + i * 260, 0, 110, 1920);
    }
    drawRadialGlow(540, 1200, 560, 'rgba(255,235,175,0.45)', 'rgba(255,235,175,0)');
    box(250, 1230, 580, 620, 54, '#244a75', 9);

    seat(540, 1560, 1.72, {
      ...HIM_TRIP,
      expr: 'happy',
      blink: 0,
      onHead: wideEyes,
      frontArm: armTo('front', -46, -64, -10),
      backArm: armTo('back', 46, -64, 10)
    });
    box(-200, 1685, 1480, 560, 0, '#182438', 9);

    // Buzzing cartoon fly hovering right in front of his unblinking eyes
    if (flyX < 1120) {
      at(flyX, flyY, 1, () => {
        const wing = Math.sin(t * 95) * 10;
        ctx.strokeStyle = 'rgba(20,18,22,0.38)'; ctx.lineWidth = 5;
        ctx.setLineDash([10, 10]);
        ctx.beginPath(); ctx.moveTo(-48, 12); ctx.quadraticCurveTo(-20, -14, 0, 0); ctx.stroke();
        ctx.setLineDash([]);
        oval(-8, -14 + wing * 0.3, 12, 7, '#f5fbff', 3.5, -0.4);
        oval(6, -14 - wing * 0.3, 12, 7, '#f5fbff', 3.5, 0.4);
        oval(0, 0, 13, 9, '#23202a', 4);
      });
    }

    // Golden sparkle ping right on "blink."
    if (ping) {
      const rU = rango(t, B.blink, B.blink + 0.38);
      ctx.strokeStyle = `rgba(255,230,120,${1 - rU})`; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(490, 1195, 22 + rU * 70, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.arc(590, 1195, 22 + rU * 70, 0, 7); ctx.stroke();
      starGleam(490, 1195, 26 * gleamU);
      starGleam(590, 1195, 26 * gleamU);
    }
  });
}

// 12. He hands you his neck pillow & shares his overpriced muffin
function s12(t) {
  const pillT = smooth(rango(t, B.he4 + 0.04, B.pillow - 0.04));
  const hasPillow = t >= B.pillow - 0.05;
  const pillPop = hasPillow ? pop(t, B.pillow, 0.28) : 0;
  const mufPhase = t >= B.shares;
  const mufU = mufPhase ? smooth(rango(t, B.shares, B.muffin - 0.05)) : 0;
  const mufGot = t >= B.muffin;
  const tagSwing = mufGot ? Math.sin((t - B.muffin) * 10) * 0.28 * Math.exp(-(t - B.muffin) * 2.2) : 0;

  const herExpr = mufGot ? 'happy' : hasPillow ? 'shock' : 'grumpy';
  const herHeadObj = !hasPillow && !mufGot ? dead(HER) : HER;

  W(() => {
    cam(t, B.he4 - 0.11, B.worth, 1.0, 1.07, 1250, shakeAt(t, B.muffin, 0.28, 9));
    terminalBg(t, 'sunset');
    gateSign(540, 845, 0.92, 'GATE 12', true, t);

    drawByDepth([
      [1640, () => gateRow(540, 1760, 1.18, 4, '#2a5a8a')],
      [1650, () => bakeryBag(875, 1637, 0.95)],
      [1700, () => benchLegs(365, 1637, 1760, 1)],
      [1701, () => benchLegs(715, 1637, 1760, -1)],
      [1710, () => seat(365, 1595, 1.34, {
        ...herHeadObj,
        expr: herExpr,
        lookX: 1,
        onBody: () => { if (hasPillow) neckPillowCollar(pillPop); },
        frontArm: armTo('front', -82, -14),
        backArm: mufGot
          ? armTo('back', 112, -88, 12)
          : hasPillow
            ? armTo('back', 58, -104, 14)
            : armTo('back', 74, -8)
      })],
      [1715, () => seat(715, 1595, 1.34, {
        ...HIM,
        expr: 'happy',
        lookX: 1,
        facing: -1,
        onBody: () => {
          backpackStrap();
          if (!mufPhase && pillT < 0.35) neckPillowCollar(1);
        },
        frontArm: armTo('front', -76, -12),
        backArm: mufPhase
          ? armTo('back', lerp(80, 124, mufU), lerp(-60, -88, mufU), 12)
          : armTo('back', lerp(48, 132, pillT), lerp(-102, -96, pillT), 12),
        holdBack: mufPhase
          ? () => muffinHalf(1.06, 1, true, tagSwing, -1)
          : (!hasPillow && pillT >= 0.35 ? () => neckPillowProp(0.84) : null)
      })]
    ]);

    if (mufGot) {
      const spU = pop(t, B.muffin, 0.25);
      starGleam(542, 1425, 22 * spU);
    }
  });
}

// 13. Worth it (warm twilight tender turn under closing card)
function s13(t) {
  const lean = smooth(rango(t, B.worth, B.worth + 0.42));
  const blinkNow = t > 22.12 && t < 22.42 ? 1 : 0;
  W(() => {
    cam(t, B.worth - 0.22, 23.08, 1.12, 1.24, 1295);
    terminalBg(t, 'sunset');
    gateSign(540, 845, 0.92, 'GATE 12', true, t);
    drawRadialGlow(540, 1240, 620, 'rgba(255,190,120,0.34)', 'rgba(255,190,120,0)');

    drawByDepth([
      [1640, () => gateRow(540, 1760, 1.18, 4, '#2a5a8a')],
      [1700, () => benchLegs(355, 1637, 1760, 1)],
      [1701, () => benchLegs(725, 1637, 1760, -1)],
      [1710, () => seat(355 + 14 * lean, 1595, 1.36, {
        ...HER,
        expr: 'happy',
        lookX: 1,
        blink: blinkNow,
        bodyLean: 0.09 * lean,
        onBody: () => neckPillowCollar(1),
        frontArm: armTo('front', -76, -10),
        backArm: armTo('back', 102, -98, 14),
        holdBack: () => muffinHalf(0.95, 1, true, Math.sin(t * 3) * 0.08)
      })],
      [1715, () => seat(725 - 12 * lean, 1595, 1.36, {
        ...HIM_PACK,
        facing: -1,
        expr: 'happy',
        lookX: 1,
        blink: blinkNow,
        bodyLean: -0.05 * lean,
        frontArm: armTo('front', -76, -10),
        backArm: armTo('back', 102, -94, 14),
        holdBack: () => muffinHalf(0.95, -1, false)
      })]
    ]);

    hearts(t, 540, 1020, 5, 0.95);
  });
}

const CUTS2 = [
  [11.28, s08],
  [B.now - 0.11, s09],
  [B.perf2 - 0.10, s10],
  [17.25, s11],
  [B.he4 - 0.11, s12],
  [B.worth - 0.22, s13]
];
SCENES.push(...CUTS2.map(([start, fn], i) => ({
  start,
  end: CUTS2[i + 1] ? CUTS2[i + 1][0] + 0.32 : 23.08,
  fade: i === 0 ? 0.30 : (fn === s13 ? 0.26 : 0.08),
  fn
})));
FLASHES.push(
  [B.delayed, 0.24, 0.28],
  [B.live, 0.22, 0.20],
  [B.blink, 0.20, 0.18],
  [B.muffin, 0.22, 0.18]
);
