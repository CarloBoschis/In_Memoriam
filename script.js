(() => {
  const $ = (s) => document.querySelector(s);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const intro = $("#intro"), listen = $("#listen"), body = $("#card-body"), card = $("#card");

  /* ------------------------------------------------ IN MEMORIAM come equalizzatore
     Ogni lettera è una barra. I tracciati si ricalcolano all'altezza h, così si
     allungano le aste mentre i tratti orizzontali restano dello stesso spessore. */
  const GLYPH = {
    I: [464, (h) => `M62 0V${h}H402V0Z`],
    N: [1020, (h) => `M78 0V${h}H440L602 ${h * .521}V${h}H942V0H598L422 ${h * .5}V0Z`],
    M: [1528, (h) => `M78 0V${h}H614L762 ${h * .39}L909 ${h}H1450V0H1128V${h * .72}L926 0H610L396 ${h * .72}V0Z`],
    E: [843, (h) => { const m = h * .518; return `M78 0V${h}H782V${h - 340}H436V${m + 165}H768V${m - 165}H436V343H805V0Z`; }],
    O: [996, (h) => { const t = (y) => y + h - 1760; return `M498 -16Q287 -16 175.5 111.5Q64 239 64 480V${t(1316)}Q64 ${t(1542)} 174.5 ${t(1659)}Q285 ${t(1776)} 498 ${t(1776)}Q711 ${t(1776)} 821.5 ${t(1659)}Q932 ${t(1542)} 932 ${t(1316)}V480Q932 239 820.5 111.5Q709 -16 498 -16ZM501 308Q581 308 581 463V${t(1322)}Q581 ${t(1452)} 503 ${t(1452)}Q415 ${t(1452)} 415 ${t(1319)}V461Q415 379 435 343.5Q455 308 501 308Z`; }],
    R: [976, (h) => { const t = (y) => y + h - 1760, m = (y) => y + (h - 1760) / 2; return `M62 0V${h}H618Q753 ${h} 822 ${t(1698.5)}Q891 ${t(1637)} 914.5 ${t(1526.5)}Q938 ${t(1416)} 938 ${t(1267)}V${m(1267)}Q938 ${m(1123)} 901.5 ${m(1037)}Q865 ${m(951)} 764 ${m(918)}Q847 ${m(901)} 880.5 ${m(835.5)}Q914 ${m(770)} 914 ${m(666)}V0H567V${m(689)}Q567 ${m(766)} 535.5 ${m(784.5)}Q504 ${m(803)} 434 ${m(803)}V0ZM436 ${m(1108)}H521Q594 ${m(1108)} 594 ${m(1267)}V${t(1267)}Q594 ${t(1370)} 578 ${t(1402)}Q562 ${t(1434)} 518 ${t(1434)}H436Z`; }],
    A: [994, (h) => { const y1 = h * .16, y2 = y1 + 281, a = 140 * y1 / h, b = 140 * y2 / h; return `M30 0L200 ${h}H797L964 0H631L${631 - a} ${y1}H${372 + a}L372 0ZM${372 + b} ${y2}H${631 - b}L502 ${h - 300}H486Z`; }],
  };
  const MIN = 1300, svg = $("#bars");
  let letters = [], mode = "loading", progress = 0, pointer = null, running = true, last = 0, beat = 0;

  function layout() {
    const W = svg.clientWidth, H = svg.clientHeight, gap = 12;
    const rows = W > H ? ["IN MEMORIAM"] : ["IN", "MEMO", "RIAM"];
    const old = letters, rowH = (H - gap * (rows.length - 1)) / rows.length;
    letters = []; svg.replaceChildren();
    rows.forEach((row, r) => {
      const adv = [...row].map((ch) => ch === " " ? 300 : GLYPH[ch][0]);
      const s = W / (adv.reduce((a, b) => a + b) - 140);
      let x = -62;
      [...row].forEach((ch, i) => {
        if (ch !== " ") {
          const path = svg.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "path"));
          const n = letters.length;
          letters.push({ path, draw: GLYPH[ch][1], s, x: x * s, cx: (x + adv[i] / 2) * s, cy: (rowH + gap) * r + rowH / 2, y: (rowH + gap) * r + rowH, full: rowH, v: old[n] ? old[n].v : 0, to: old[n] ? old[n].to : 0 });
        }
        x += adv[i];
      });
    });
    letters.forEach(paint);
  }

  function paint(l) {
    const u = Math.max(10, l.full * l.v) / l.s, h = Math.max(u, MIN);
    l.path.setAttribute("d", l.draw(h));
    l.path.setAttribute("transform", `translate(${l.x} ${l.y}) scale(${l.s} ${-l.s * u / h})`);
  }

  function frame(t) {
    if (!running) return;
    const dt = Math.min(50, t - last); last = t;
    const onBeat = t > beat;
    if (onBeat) beat = t + (mode === "loading" ? 170 : 560);
    const span = svg.clientWidth * 0.16;
    letters.forEach((l, i) => {
      if (mode === "flat") l.to = 0;
      else if (mode === "open") l.to = 1;
      else if (mode === "loading") { if (onBeat) l.to = progress * (0.25 + 0.75 * Math.random()); }
      else if (pointer) l.to = 0.42 + 0.58 * Math.exp(-(((pointer.x - l.cx) / span) ** 2) - (letters[0].s === l.s ? 0 : ((pointer.y - l.cy) / l.full) ** 2));
      else if (onBeat) l.to = 0.5 + 0.5 * Math.random();
      const speed = mode === "flat" ? 55 + i * 9 : mode === "open" ? 90 : mode === "loading" ? 80 : 150;
      l.v += (l.to - l.v) * (1 - Math.exp(-dt / speed));
      paint(l);
    });
    requestAnimationFrame(frame);
  }

  intro.addEventListener("pointermove", (e) => {
    const r = svg.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  intro.addEventListener("pointerleave", () => { pointer = null; });
  intro.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") pointer = null; });
  intro.addEventListener("pointercancel", () => { pointer = null; });

  async function runIntro() {
    layout();
    if (calm) { letters.forEach((l) => { l.v = 1; paint(l); }); intro.classList.remove("loading"); return; }
    requestAnimationFrame(frame);
    const num = $("#counter b"), t0 = performance.now(), dur = 2400;
    await new Promise((done) => (function tick() {
      progress = Math.min(1, (performance.now() - t0) / dur);
      num.textContent = Math.round(progress * 100);
      progress < 1 ? setTimeout(tick, 40) : done();
    })());
    // il colpo: tutte le barre al massimo, la pagina passa dal nero al rosso
    mode = "open";
    intro.classList.remove("loading");
    await wait(1500);
    if (mode === "open") mode = "play";
  }

  /* ------------------------------------------------ transizione a tessere */
  async function tiles(host, full, swap) {
    if (calm) { swap(); return; }
    const r = full ? { width: innerWidth, height: innerHeight } : host.getBoundingClientRect();
    const size = Math.max(70, Math.max(r.width, r.height) / 9);
    const c = Math.ceil(r.width / size), n = Math.ceil(r.height / size);
    const layer = document.createElement("div");
    layer.className = "tiles" + (full ? " full" : "");
    layer.style.gridTemplate = `repeat(${n},1fr) / repeat(${c},1fr)`;
    layer.innerHTML = "<i></i>".repeat(c * n);
    host.appendChild(layer);
    const all = shuffle([...layer.children]), spread = full ? 480 : 340;
    const step = (v) => Promise.all(all.map((el, i) => wait(i / all.length * spread).then(() => { el.style.opacity = v; })));
    await step(1); await wait(60); swap(); shuffle(all); await wait(60); await step(0);
    layer.remove();
  }

  /* ------------------------------------------------ card */
  const norm = (s) => s.toLowerCase().split(" - ")[0].replace(/[^\p{L}\p{N}]/gu, "");
  const byId = new Map(CARDS.map((c) => [c.id, c]));
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  function render(c) {
    const out = [];
    if (c.titolo) { const p = el("p", "song", c.brano); if (c.artista) p.append(", ", el("span", "", c.artista)); out.push(p); }
    else if (c.artista) out.push(el("p", "song", c.artista));
    out.push(el("h2", "title", c.titolo || c.brano));

    const text = el("div", "text");
    if (c.testo && c.testo.trim()) c.testo.trim().split(/\n\s*\n/).forEach((p) => text.append(el("p", "", p.replace(/\s*\n\s*/g, " "))));
    else if (SITO.segnaposto && !c.senzaCard) text.append(el("p", "todo", "Qui va il testo di questa canzone. Scrivilo in cards.js, alla voce “testo”."));
    out.push(text);

    const imgs = (c.immagini || []).filter(Boolean);
    const box = el("div", "images");
    imgs.forEach((i) => {
      const src = typeof i === "string" ? i : i.file, cap = typeof i === "string" ? "" : i.didascalia || "";
      const fig = el("figure"), im = el("img");
      im.alt = cap; im.src = "immagini/" + src;
      im.onerror = () => SITO.segnaposto ? im.replaceWith(el("div", "slot todo", `Non trovo immagini/${src}`)) : fig.remove();
      fig.append(im); if (cap) fig.append(el("figcaption", "", cap));
      box.append(fig);
    });
    if (box.children.length) out.push(box);

    body.replaceChildren(...out);
    body.scrollTop = 0;
    fitTitle();
  }

  // Il titolo più grande possibile che sta in tre righe, senza spezzare parole
  function fitTitle() {
    const h = body.querySelector(".title"); if (!h) return;
    const maxH = body.clientHeight * 0.48, w = h.clientWidth;
    let s = Math.min(w * 0.3, 260);
    h.style.overflowWrap = "normal";
    for (; s > 18; s *= 0.94) {
      h.style.fontSize = s + "px";
      if (h.scrollWidth <= w && h.offsetHeight <= Math.min(maxH, s * 1.08 * 3.2)) break;
    }
    h.style.overflowWrap = "";
  }

  function welcome() {
    body.replaceChildren(el("h2", "title", SITO.titoloIniziale), el("div", "text", SITO.testoIniziale));
    fitTitle();
  }

  let currentId = null, queue = Promise.resolve();
  function showCard(c) {
    queue = queue.then(() => c.id === currentId ? tiles(card, false, () => render(c)) : null);
  }

  async function onTrack(uri) {
    const m = /^spotify:track:(\w+)/.exec(uri || "");
    if (!m || m[1] === currentId) return;
    const id = currentId = m[1];
    let c = byId.get(id);
    if (!c) {
      // In alcuni paesi Spotify usa un altro codice per lo stesso brano: lo ritrovo dal titolo.
      let name = "";
      try { name = (await (await fetch("https://open.spotify.com/oembed?url=spotify:track:" + id)).json()).title || ""; } catch {}
      if (id !== currentId) return;
      c = name && CARDS.find((k) => norm(k.brano) === norm(name));
      c = { ...(c || { brano: name || "Untitled", artista: "" }), id };
      console.info("Brano senza card in cards.js:", id, name);
    }
    const i = CARDS.findIndex((k) => k.id === c.id);
    if (i >= 0) { pos = i; mark(c.id); }
    showCard(c);
  }

  /* ------------------------------------------------ playlist
     Il sito carica una canzone alla volta nel player di Spotify: così sa sempre quale
     brano sta suonando, e la lista non ha il limite dei 100 brani del player. */
  let controller = null, started = false, wantPlay = false, pos = 0, advanced = null;
  // Mentre il player carica la canzone scelta, per un attimo comunica ancora quella
  // di prima: in quel momento ignoro tutto ciò che non è il brano atteso.
  let pending = null, pendingUntil = 0;
  function stale(uri) {
    if (!pending) return false;
    if ((uri || "").endsWith(pending) || Date.now() > pendingUntil) { pending = null; return false; }
    return true;
  }
  const list = $("#list"), rows = [];

  function play(i) {
    if (!CARDS[i]) return;
    pos = i; wantPlay = true; advanced = null;
    pending = CARDS[i].id; pendingUntil = Date.now() + 8000;
    mark(CARDS[i].id);
    if (controller) controller.loadUri("spotify:track:" + CARDS[i].id);
    onTrack("spotify:track:" + CARDS[i].id);
  }

  function mark(id) {
    rows.forEach((b) => b.setAttribute("aria-current", b.dataset.id === id));
    const b = rows.find((b) => b.dataset.id === id);
    if (b) { // porta in vista la canzone in corso senza far scorrere la pagina
      const top = b.offsetTop - list.offsetTop, bottom = top + b.offsetHeight;
      if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) list.scrollTop = top - list.clientHeight / 3;
    }
  }

  function onUpdate({ playingURI, isPaused, duration, position }) {
    if (!/^spotify:track:/.test(playingURI || "") || stale(playingURI)) return;
    if (!isPaused) onTrack(playingURI);
    // la canzone è finita: parte la successiva
    if (duration > 0 && position >= duration - 50 && advanced !== playingURI) {
      advanced = playingURI;
      if (pos + 1 < CARDS.length) play(pos + 1);
    }
  }

  list.append(...CARDS.map((c, i) => {
    const b = el("button"); b.type = "button"; b.dataset.id = c.id;
    b.append(el("i", "", i + 1), el("b", "", c.brano), el("span", "", c.artista));
    b.onclick = () => play(i);
    rows.push(b);
    return b;
  }));
  $("#count").textContent = `${CARDS.length} songs`;
  $("#prev").onclick = () => play(pos > 0 ? pos - 1 : 0);
  $("#next").onclick = () => play(Math.min(pos + 1, CARDS.length - 1));
  $("#open").href = "https://open.spotify.com/playlist/" + SITO.playlist.split(":").pop();

  /* ------------------------------------------------ Spotify */
  window.onSpotifyIframeApiReady = (api) => {
    api.createController($("#spotify"), { uri: "spotify:track:" + CARDS[0].id, width: "100%", height: 152 }, (ctl) => {
      controller = ctl;
      ctl.addListener("playback_started", (e) => { if (!stale(e.data.playingURI)) onTrack(e.data.playingURI); });
      ctl.addListener("playback_update", (e) => onUpdate(e.data));
      ctl.addListener("ready", () => { if (wantPlay) ctl.play(); });
    });
  };
  setTimeout(() => {
    if (!controller) $("#player").replaceChildren(el("p", "player-error", "The Spotify player didn’t load. Check your connection or turn off your ad blocker for this page, then reload."));
  }, 12000);

  /* ------------------------------------------------ avvio */
  $("#start").addEventListener("click", async () => {
    if (started) return;
    started = true;
    wantPlay = true;
    if (controller) controller.play(); // parte dalla prima canzone. Se il browser blocca l'avvio automatico, si preme play nel player
    mode = "flat"; // linea piatta
    await wait(calm ? 0 : 900);
    await tiles(document.body, true, () => { running = false; intro.classList.add("gone"); listen.inert = false; fitTitle(); });
    body.focus({ preventScroll: true });
  });

  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (running) layout(); fitTitle(); }, 80); });

  // Anteprima senza musica: index.html?card=12 apre direttamente la card numero 12
  const n = parseInt(new URLSearchParams(location.search).get("card"), 10);
  if (CARDS[n - 1]) {
    running = false; started = true; intro.classList.add("gone"); listen.inert = false;
    document.fonts.ready.then(() => render(CARDS[n - 1]));
    render(CARDS[n - 1]);
  } else { welcome(); document.fonts.ready.then(() => { if (!currentId) fitTitle(); }); runIntro(); }
})();
