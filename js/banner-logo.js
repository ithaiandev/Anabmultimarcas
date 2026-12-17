// ============================================================
//  Animação do 1º banner: o Asad borrifa e a névoa forma o logo da Ana B.
//  (veio de imagens/banners/Perfume3d logo/anab-logo-spray.html)
//  Ocupa o banner todo: o fundo e as luzes vão de ponta a ponta e o perfume com o logo fica no meio.
//  Uso: const anim = animacaoLogo(canvas, "imagens/banners/asad-black.webp", "imagens/banners/anab-logo.png");
//       anim.comecar()  -> recomeça do borrifo
//       anim.parar()    -> para (quando o banner troca)
// ============================================================
function animacaoLogo(cv, fotoPerfume, fotoLogo) {
  const C = 1080, CYCLE = 8, PRESS = 1.0, TXT = PRESS + 1.9, DIS = PRESS + 5.4;
  const g = cv.getContext("2d");
  const img = new Image(); img.src = fotoPerfume;
  const IW = 464, IH = 363, S = 1.5, PW = IW * S, PH = IH * S, PX = (C - PW) / 2 + 10, PY = C - PH - 150;
  const NX = PX + 300 * S, NY = PY + 50 * S; // bico do frasco
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function sprite(sz, stops) { const c = document.createElement("canvas"); c.width = c.height = sz; const x = c.getContext("2d"); const gr = x.createRadialGradient(sz / 2, sz / 2, 0, sz / 2, sz / 2, sz / 2); stops.forEach((s) => gr.addColorStop(s[0], s[1])); x.fillStyle = gr; x.fillRect(0, 0, sz, sz); return c; }
  const mist = sprite(128, [[0, "rgba(240,226,205,.9)"], [.45, "rgba(230,210,180,.4)"], [1, "rgba(220,195,160,0)"]]);
  const puff = sprite(256, [[0, "rgba(235,220,198,.8)"], [.5, "rgba(220,200,170,.28)"], [1, "rgba(210,185,150,0)"]]);
  const rose = sprite(48, [[0, "rgba(255,250,248,1)"], [.2, "rgba(250,200,190,.9)"], [1, "rgba(220,140,130,0)"]]);
  const spark = sprite(48, [[0, "rgba(255,255,255,1)"], [.2, "rgba(255,230,170,.9)"], [1, "rgba(255,200,110,0)"]]);
  const bok = sprite(96, [[0, "rgba(216,180,106,.5)"], [.7, "rgba(216,180,106,.15)"], [1, "rgba(216,180,106,0)"]]);
  const R = rng(7), P = [], U = [], K = [], B = [];
  const ANG = -Math.PI / 2 + 0.32;
  for (let i = 0; i < 650; i++) { const b = PRESS + 0.08 + Math.pow(R(), 1.6) * 0.75, a = ANG + (R() - .5) * 0.85 * (R() < .85 ? 1 : 1.5), sp = 400 + R() * 640, f = 0.6 + R() * 0.9; P.push({ b, a, sp, f, k: 2.4 + R() * 1.2, life: 1.6 + R() * 1.8, ph: R() * 6.28, w: 0.6 + R() * 1.2 }); }
  for (let i = 0; i < 46; i++) { const b = PRESS + 0.15 + R() * 0.8, a = ANG + (R() - .5) * 0.6; U.push({ b, a, sp: 240 + R() * 320, k: 1.9 + R() * 0.8, life: 2.6 + R() * 1.8, sz: 120 + R() * 170, ph: R() * 6.28 }); }
  for (let i = 0; i < 170; i++) { const b = PRESS + 0.1 + R() * 0.9, a = ANG + (R() - .5) * 0.7; K.push({ b, a, sp: 360 + R() * 700, k: 2.3 + R() * 1.4, life: 1.8 + R() * 2.2, f: 0.5 + R() * 1.2, ph: R() * 6.28, tw: 6 + R() * 10 }); }
  for (let i = 0; i < 26; i++) B.push({ x: R() * C, y: R() * C * 0.8, r: 20 + R() * 70, s: 6 + R() * 14, ph: R() * 6.28 });
  const T = [0, 1, 2].map((i) => ({ x: NX + 70 + i * 75, amp: 22 + i * 10, fr: 0.8 + i * .2, ph: i * 1.9, st: PRESS + 0.9 + i * 0.35 }));
  function pos(p, age) { const e = (1 - Math.exp(-p.k * age)) / p.k; let x = Math.cos(p.a) * p.sp * e, y = Math.sin(p.a) * p.sp * e; x += Math.cos(p.ph) * age * 38; y += Math.sin(p.ph * 1.7) * age * 26; y -= 10 * age * age + 14 * age; x += Math.sin(age * 2.2 + p.ph) * 14 * age + 18 * age; const f = p.f ?? 1; return [NX + x * f, NY + y * f]; }

  function draw(t) {
    const c = ((t % CYCLE) + CYCLE) % CYCLE;
    const bg = g.createRadialGradient(LARG / 2, C * 0.42, 40, LARG / 2, C * 0.5, Math.max(LARG, C) * 0.62); bg.addColorStop(0, "#2b2015"); bg.addColorStop(.55, "#130e09"); bg.addColorStop(1, "#070504");
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, LARG, C);
    g.globalCompositeOperation = "lighter";
    for (const b of B) { const y = b.y - ((t * b.s) % C); const yy = y < -100 ? y + C : y; g.globalAlpha = .35 + .25 * Math.sin(t * .8 + b.ph); g.drawImage(bok, b.x * LARG / C - b.r, yy - b.r, b.r * 2, b.r * 2); }
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    g.translate(OX, 0); // daqui pra baixo, a cena no meio
    const fl = g.createLinearGradient(0, PY + PH - 20, 0, C); fl.addColorStop(0, "rgba(60,44,26,.35)"); fl.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = fl; g.fillRect(-OX, PY + PH - 20, LARG, C);
    const pr = c - PRESS, dip = pr > 0 && pr < 0.35 ? Math.sin(pr / 0.35 * Math.PI) * 7 : 0;
    const fy = Math.sin(t * 1.05) * 6 + dip;
    if (img.complete && img.naturalWidth) {
      g.save(); g.translate(0, (PY + PH + fy) * 2 - 6); g.scale(1, -1); g.globalAlpha = .16; g.drawImage(img, PX, PY + fy, PW, PH); g.restore();
      g.globalAlpha = 1; const fade = g.createLinearGradient(0, PY + PH + fy - 4, 0, PY + PH + fy + 190); fade.addColorStop(0, "rgba(11,8,6,0)"); fade.addColorStop(1, "rgba(11,8,6,1)"); g.fillStyle = fade; g.fillRect(-OX, PY + PH + fy - 4, LARG, 200);
      const sh = g.createRadialGradient(C / 2 + 10, PY + PH + fy - 8, 10, C / 2 + 10, PY + PH + fy - 8, PW * 0.5); sh.addColorStop(0, "rgba(0,0,0,.55)"); sh.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = sh; g.save(); g.translate(C / 2 + 10, PY + PH + fy - 8); g.scale(1, .12); g.translate(-(C / 2 + 10), -(PY + PH + fy - 8)); g.fillRect(0, PY + PH - PW, C, PW * 2); g.restore();
      g.drawImage(img, PX, PY + fy, PW, PH);
      if (pr > 0 && pr < 1.2) { g.globalCompositeOperation = "lighter"; g.globalAlpha = Math.sin(pr / 1.2 * Math.PI) * .5; g.drawImage(puff, NX - 90, NY + fy - 70, 180, 140); g.globalCompositeOperation = "source-over"; }
    }
    g.globalCompositeOperation = "source-over";
    for (const p of U) { const a = c - p.b; if (a < 0 || a > p.life) continue; const [x, y] = pos(p, a); const l = a / p.life, al = Math.min(1, a * 4) * (1 - l) * (1 - l) * .12; const r = p.sz * (0.3 + a * 0.6); g.globalAlpha = al; g.drawImage(puff, x - r, y - r + fy * 0.3, r * 2, r * 2); }
    for (const p of P) { const a = c - p.b; if (a < 0 || a > p.life) continue; const [x, y] = pos(p, a); const l = a / p.life; const al = Math.min(1, a * 10) * Math.pow(1 - l, 1.5) * (0.05 + 0.04 * p.w) * (p.f > 1.2 ? 0.75 : 1); const r = (6 + a * 46 * p.w) * p.f; g.globalAlpha = al; g.drawImage(mist, x - r, y - r + fy * 0.3, r * 2, r * 2); }
    g.globalCompositeOperation = "lighter";
    for (const p of K) { const a = c - p.b; if (a < 0 || a > p.life) continue; const [x, y] = pos(p, a); const l = a / p.life; const tw = .5 + .5 * Math.sin(a * p.tw + p.ph); const al = Math.min(1, a * 10) * (1 - l) * tw * .75; const r = (3 + 5 * p.f) * (0.6 + tw * .6); g.globalAlpha = al; g.drawImage(spark, x - r, y - r + fy * 0.3, r * 2, r * 2); }
    g.lineCap = "round";
    for (const s of T) {
      const a = c - s.st; if (a < 0 || a > 3.6) continue; const head = Math.min(1, a / 1.6), tail = Math.max(0, (a - 1.4) / 2.2);
      const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; if (u < tail || u > head) continue; const y = NY - 180 - u * 460, x = s.x + Math.sin(u * s.fr * 6.28 + s.ph + a * 0.9) * s.amp * (0.5 + u) + u * 40; pts.push([x, y, u]); }
      if (pts.length < 2) continue; const al = Math.sin(Math.min(1, a / 3.6) * Math.PI) * .32;
      for (const [w, m] of [[10, .10], [4, .3], [1.2, .9]]) { g.globalAlpha = al * m; g.strokeStyle = "rgba(233,196,120,1)"; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); }
    }
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  }

  // ---- marca Ana B ----
  const TX = C / 2, TY = 215, LW = 860, LH = LW * 444 / 1160; let pts = null, txtC = null;
  const logo = new Image(); logo.src = fotoLogo;
  function words(x) { x.drawImage(logo, TX - LW / 2, 210 - LH / 2, LW, LH); }
  function prep() {
    const c = document.createElement("canvas"); c.width = C; c.height = 420; const x = c.getContext("2d");
    words(x);
    const d = x.getImageData(0, 0, C, 420).data, all = [];
    for (let y = 0; y < 420; y += 4) for (let xx = 0; xx < C; xx += 4) if (d[(y * C + xx) * 4 + 3] > 150) all.push([xx, y - 210 + TY]);
    const r = rng(11); pts = []; const step = Math.max(1, all.length / 900);
    for (let i = 0; i < all.length; i += step) { const p = all[Math.floor(i)]; pts.push({ x: p[0], y: p[1], b: PRESS + 0.12 + r() * 0.55, d: 0.85 + r() * 0.6, cx: (r() - .5) * 360, cy: -120 - r() * 220, ph: r() * 6.28, f: 0.6 + r() * 0.9, up: 40 + r() * 90, dl: r() * 0.5 }); }
    txtC = document.createElement("canvas"); txtC.width = C; txtC.height = 420; const t = txtC.getContext("2d");
    t.shadowColor = "rgba(240,160,150,.55)"; t.shadowBlur = 24; words(t); t.shadowBlur = 0; words(t);
  }
  const ease = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const shine = document.createElement("canvas"); shine.width = C; shine.height = 420;
  function brand(t) {
    if (!pts) return; const c = ((t % CYCLE) + CYCLE) % CYCLE; const pf = Math.sin(t * 1.05) * 6 * 0.3;
    g.globalCompositeOperation = "lighter";
    for (const p of pts) {
      const a = c - p.b; if (a < 0) continue; let x, y, al, r = (3 + 4 * p.f);
      if (a < p.d) { const u = ease(a / p.d), sx = NX, sy = NY + pf, mx = (NX + p.x) / 2 + p.cx, my = Math.min(NY, p.y) + p.cy; x = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * mx + u * u * p.x; y = (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * my + u * u * p.y; al = Math.min(1, a * 6) * .9; }
      else if (c < DIS) { x = p.x + Math.sin(c * 3 + p.ph) * 1.2; y = p.y + Math.cos(c * 2.6 + p.ph) * 1.2; const k = (c - TXT) / 0.7; al = k < 0 ? .9 : Math.max(0, .9 - k * .8); r *= 0.8; }
      else { const k = c - DIS - p.dl; if (k < 0) { x = p.x; y = p.y; al = .12; } else { x = p.x + Math.sin(k * 2 + p.ph) * 20 * k + 18 * k; y = p.y - p.up * k - 14 * k * k; al = Math.max(0, .85 * (1 - k / 1.5)); r *= 1 + k * .8; } }
      if (al <= 0) continue; const tw = .6 + .4 * Math.sin(c * 9 + p.ph); g.globalAlpha = al * tw; g.drawImage(rose, x - r, y - r, r * 2, r * 2);
    }
    let ta = 0; if (c >= TXT && c < DIS + 0.9) ta = c < TXT + 0.7 ? (c - TXT) / 0.7 : c < DIS ? 1 : 1 - (c - DIS) / 0.9;
    if (ta > 0) {
      g.globalCompositeOperation = "source-over"; g.globalAlpha = ta; g.drawImage(txtC, 0, TY - 210);
      const sw = (c - TXT - 0.6) / 1.4;
      if (sw > 0 && sw < 1) { const sx = 200 + sw * 700; const tc = shine.getContext("2d"); tc.globalCompositeOperation = "source-over"; tc.clearRect(0, 0, C, 420); tc.drawImage(txtC, 0, 0); tc.globalCompositeOperation = "source-in"; const lg = tc.createLinearGradient(sx - 90, 0, sx + 90, 0); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(.5, "rgba(255,238,232,.95)"); lg.addColorStop(1, "rgba(255,255,255,0)"); tc.fillStyle = lg; tc.fillRect(0, 0, C, 420); g.globalCompositeOperation = "lighter"; g.globalAlpha = ta * .8; g.drawImage(shine, 0, TY - 210); }
    }
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  }
  logo.decode().then(prep, () => {}); // as partículas do logo ficam prontas assim que a imagem chega

  // ---- controle: desenha no tamanho da tela (mais leve no celular) e só quando o banner está aparecendo ----
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let t0 = 0, quadro = 0, rodando = false;
  // o canvas pode ser mais largo que alto (banner inteiro): a altura vale 1080 "pontos" e a largura cresce
  let LARG = C, OX = 0;
  function ajustarTamanho() {
    const cw = cv.clientWidth || 1080, ch = cv.clientHeight || cw;
    // no máximo 1,5x a tela: a névoa tem centenas de partículas, e em resolução maior o celular perde fluidez no borrifo
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    const h = Math.round(Math.min(C, ch * dpr)), w = Math.round(h * cw / ch);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const k = h / C;
    LARG = Math.max(C, w / k); OX = (LARG - C) / 2;
    g.setTransform(k, 0, 0, k, 0, 0);
  }
  function desenhar(t) { ajustarTamanho(); draw(t); brand(t); }
  function loop(n) {
    if (!rodando) return;
    desenhar((n - t0) / 1000);
    quadro = requestAnimationFrame(loop);
  }
  // quem decide quando começar e parar (banner aparecendo, aba aberta) é o js/app.js
  const pronto = Promise.all([img.decode(), logo.decode()]).then(() => { if (!pts) prep(); });
  let parada = false; // sem animação: mostra o logo já formado
  function comecar() {
    cancelAnimationFrame(quadro);
    if (parado) { parada = true; pronto.then(() => desenhar(TXT + 1), () => {}); return; }
    rodando = true; t0 = performance.now();
    quadro = requestAnimationFrame(loop);
  }
  function parar() { rodando = false; parada = false; cancelAnimationFrame(quadro); }
  // sem animação, a imagem parada é redesenhada se a tela mudar de tamanho (ex.: celular deitado)
  if (parado) addEventListener("resize", () => { if (parada) desenhar(TXT + 1); });
  return { comecar, parar };
}
