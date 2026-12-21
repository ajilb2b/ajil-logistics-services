// The Doha skyline behind every page hero: three silhouette layers that drift with the pointer and the scroll,
// lit windows, a still reflection, and vans, cars and riders driving the waterfront. Ported from the approved
// HTML prototype. Draws at most ~30 fps, only while on screen and the tab is visible.

type Colours = [string, string, number];
type Theme = {
  far: string; mid: string; win: [string | 0, string]; haze: string; wat: [string, string]; veil: string;
  star: number; ink?: string; pal?: Colours[];
};
type Car = { x0: number; v: number; kind: number; far: boolean; min: number; o: number; px?: number };
type Pin = { n: { x: number; y: number; on?: number }; s: number };

const MARKS: [number, number, number, string][] = [[40, 22, 204, "torch"], [132, 112, 56, "mia"], [250, 40, 108, "step"], [306, 34, 148, "ant"], [362, 29, 170, "palm"], [399, 29, 170, "palm"], [462, 46, 188, "twist"], [536, 44, 206, "doha"], [606, 40, 156, "slant"], [674, 54, 180, "tornado"], [750, 40, 232, "spire"], [822, 46, 196, "wtc"], [888, 40, 148, "step"], [946, 44, 118, "flat"], [1066, 124, 62, "pyr"], [1176, 38, 92, "flat"], [1296, 86, 120, "cres"]];

function prng(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mountSky(cv: HTMLCanvasElement): () => void {
  const ctx = cv.getContext("2d");
  if (!ctx) return () => {};
  const cx: CanvasRenderingContext2D = ctx;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = cv.parentElement;
  const M = Number(hero?.getAttribute("data-m")) || 1;

  const WH: Colours = ["#FFFFFF", "#E3E4FA", 1], AM: Colours = ["#33D6A8", "#33D6A8", 0], PE: Colours = ["#BFC2FF", "#9DA1F7", 0], RO: Colours = ["#6E70FF", "#4A4CEB", 0], DK: Colours = ["#3A3AD8", "#1B1A63", 0];
  const NIGHT: Theme = { far: "rgba(98,100,210,.55)", mid: "#8E91EC", win: [0, "#2B2BE0"], haze: "96,88,230", wat: ["#15175C", "#090A30"], veil: "9,10,48", star: 1 };
  const WHITE: Theme = { far: "rgba(150,154,240,.38)", mid: "#C3C6FA", win: [0, "#2B2BE0"], haze: "169,173,255", wat: ["#E3E5FF", "#F4F5FF"], veil: "244,245,255", star: 0, ink: "#1B1A63", pal: [RO, PE, DK, RO, PE, DK, RO, AM, PE, DK, RO, PE, RO, DK, PE, AM, RO] };
  const T: Theme = document.documentElement.getAttribute("data-base") === "white" ? WHITE : NIGHT;
  const INK = T.ink ?? "#1B1A63";
  let AMB = "#33D6A8", ARGB = "51,214,168";

  const L: HTMLCanvasElement[] = [];
  let W = 0, H = 0, S = 1, K = 1, dpr = 1, by = 0, raf = 0, last = 0, lastPin = 0, px = 0, gx = 0, seen = true;
  const pad = 44;
  let stars: { x: number; y: number; s: number; p: number; v: number }[] = [];
  let nodes: { x: number; y: number; on?: number }[] = [];
  let cars: Car[] = [];
  let pins: Pin[] = [];

  function shape(p: Path2D, x: number, y: number, w: number, h: number, kind: string) {
    const l = x - w / 2, r = x + w / 2;
    if (kind === "doha") { const bh = h - w / 2 - 16 * S; p.moveTo(l, y); p.lineTo(l, y - bh); p.arc(x, y - bh, w / 2, Math.PI, 0); p.lineTo(r, y); p.closePath(); p.rect(x - 0.8, y - h, 1.6, 16 * S + 2); }
    else if (kind === "tornado") { p.moveTo(l, y); p.quadraticCurveTo(x - w * 0.14, y - h * 0.52, l + w * 0.08, y - h); p.lineTo(r - w * 0.08, y - h); p.quadraticCurveTo(x + w * 0.14, y - h * 0.52, r, y); p.closePath(); }
    else if (kind === "torch") { p.moveTo(l + w * 0.12, y); p.quadraticCurveTo(x - w * 0.1, y - h * 0.6, l, y - h * 0.9); p.lineTo(l - w * 0.12, y - h); p.lineTo(r + w * 0.12, y - h); p.lineTo(r, y - h * 0.9); p.quadraticCurveTo(x + w * 0.1, y - h * 0.6, r - w * 0.12, y); p.closePath(); }
    else if (kind === "palm") { p.moveTo(l + w * 0.14, y); p.lineTo(l + w * 0.14, y - h * 0.84); p.lineTo(l - w * 0.04, y - h); p.lineTo(r + w * 0.04, y - h); p.lineTo(r - w * 0.14, y - h * 0.84); p.lineTo(r - w * 0.14, y); p.closePath(); }
    else if (kind === "twist") { p.moveTo(l + w * 0.06, y); p.bezierCurveTo(l - w * 0.1, y - h * 0.35, l + w * 0.3, y - h * 0.65, l + w * 0.12, y - h); p.lineTo(r - w * 0.02, y - h * 0.97); p.bezierCurveTo(r + w * 0.12, y - h * 0.62, r - w * 0.26, y - h * 0.32, r - w * 0.04, y); p.closePath(); }
    else if (kind === "wtc") { p.moveTo(l, y); p.lineTo(l, y - h * 0.8); p.quadraticCurveTo(x, y - h * 0.86, r, y - h); p.lineTo(r, y); p.closePath(); }
    else if (kind === "slant") { p.moveTo(l, y); p.lineTo(l, y - h * 0.86); p.lineTo(r, y - h); p.lineTo(r, y); p.closePath(); }
    else if (kind === "spire") { p.rect(l, y - h * 0.62, w, h * 0.62); p.rect(x - w * 0.36, y - h * 0.78, w * 0.72, h * 0.16 + 1); p.rect(x - w * 0.22, y - h * 0.88, w * 0.44, h * 0.1 + 1); p.moveTo(x - 2.2 * S, y - h * 0.88); p.lineTo(x, y - h); p.lineTo(x + 2.2 * S, y - h * 0.88); p.closePath(); }
    else if (kind === "pyr") { for (let i = 0; i < 6; i++) { const sw = w * (1 - i * 0.155); p.rect(x - sw / 2, y - (h * (i + 1)) / 6, sw, h / 6 + 0.6); } }
    else if (kind === "mia") { p.rect(l, y - h * 0.36, w, h * 0.36); p.rect(x - w * 0.31, y - h * 0.68, w * 0.62, h * 0.33); p.rect(x - w * 0.17, y - h, w * 0.34, h * 0.33); }
    else if (kind === "cres") { [1, -1].forEach((d) => { const f = (u: number) => x + d * (u - 0.5) * w; p.moveTo(f(0), y); p.quadraticCurveTo(f(-0.05), y - h * 0.78, f(0.41), y - h); p.lineTo(f(0.46), y - h * 0.9); p.quadraticCurveTo(f(0.2), y - h * 0.62, f(0.27), y); p.closePath(); }); }
    else {
      p.rect(l, y - h, w, h);
      if (kind === "step") { p.rect(x - w * 0.32, y - h - 9 * S, w * 0.64, 9 * S + 0.6); p.rect(x - w * 0.16, y - h - 16 * S, w * 0.32, 7 * S + 0.6); }
      if (kind === "ant") p.rect(x - 0.8, y - h - 18 * S, 1.6, 18 * S);
    }
  }

  function layer(draw: (g: CanvasRenderingContext2D) => void) {
    const c = document.createElement("canvas");
    c.width = Math.round((W + 2 * pad) * dpr); c.height = Math.round(H * dpr);
    const g = c.getContext("2d");
    if (g) { g.setTransform(dpr, 0, 0, dpr, pad * dpr, 0); draw(g); }
    return c;
  }

  // Vehicles, pins and lit windows follow the page accent (--acc).
  function tint() {
    const c = getComputedStyle(document.documentElement).getPropertyValue("--acc").trim();
    const m = /^#([0-9a-f]{6})$/i.exec(c);
    if (!m) return;
    const n = parseInt(m[1], 16), R = n >> 16, G = (n >> 8) & 255, B = n & 255, up = (v: number) => Math.round(v + (255 - v) * 0.22);
    AMB = c; ARGB = `${R},${G},${B}`; AM[0] = `rgb(${up(R)},${up(G)},${up(B)})`; AM[1] = c;
  }

  function build() {
    tint();
    let r = prng(11);
    const ox = (W - 1400 * S) / 2;
    const hill = (x: number) => { const u = (x - W / 2) / (700 * S + 120); return Math.exp(-u * u * 1.6); };
    L[0] = layer((g) => { const p = new Path2D(); for (let x = -pad; x < W + pad;) { const w = (22 + r() * 30) * S, h = (22 + r() * 40 + hill(x) * 74) * S; p.rect(x, by - h, w + 1, h + 1); x += w; } g.fillStyle = T.far; g.fill(p); });
    L[1] = layer((g) => { const p = new Path2D(); for (let x = -pad + r() * 20; x < W + pad;) { const w = (26 + r() * 24) * S, h = (30 + r() * 50 + hill(x) * 110 * r()) * S; if (r() < 0.7) { p.rect(x, by - h, w, h + 1); if (r() < 0.3) p.rect(x + w * 0.22, by - h - 8 * S, w * 0.56, 8 * S + 0.6); } x += w + (6 + r() * 24) * S; } g.fillStyle = T.mid; g.fill(p); });
    nodes = [];
    L[2] = layer((g) => {
      MARKS.forEach((m, k) => {
        const X = ox + m[0] * S, w = m[1] * S, h = m[2] * S, F = m[3], q = new Path2D();
        const c = T.pal ? T.pal[k % T.pal.length] : WH, lit = c[2];
        const gr = g.createLinearGradient(0, by - h, 0, by);
        shape(q, X, by, w, h, F);
        gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]); g.fillStyle = gr; g.fill(q); g.save(); g.clip(q);
        if (F === "doha") { const a = g.createLinearGradient(0, by - h, 0, by); a.addColorStop(0, lit ? "rgba(169,173,255,.55)" : "rgba(255,255,255,.4)"); a.addColorStop(0.7, "rgba(169,173,255,0)"); g.fillStyle = a; g.fillRect(X - w, by - h, 2 * w, h); }
        else if (F === "tornado" || F === "torch") { g.strokeStyle = lit ? "rgba(43,43,224,.3)" : "rgba(255,255,255,.55)"; g.lineWidth = 1; g.beginPath(); for (let i = -8; i < 10; i++) { const a = X - w / 2 + i * w * 0.3; g.moveTo(a, by); g.lineTo(a + w * 0.9, by - h); g.moveTo(a + w, by); g.lineTo(a + w * 0.1, by - h); } g.stroke(); }
        else if (F === "pyr") { g.fillStyle = lit ? (T.win[0] || AMB) : "rgba(255,255,255,.7)"; for (let i = 1; i < 6; i++) g.fillRect(X - w / 2, by - (h * i) / 6 - 1, w, 1.2); }
        else if (F !== "mia" && F !== "cres") {
          const cw = Math.max(7, 9 * S), ch = Math.max(9, 12 * S), lw = Math.max(1.6, 2 * S), lh = Math.max(2.4, 3 * S), n = Math.floor((w - 4 * S) / cw), o = (w - n * cw) / 2;
          for (let b = by - h + 8 * S; b < by - 8 * S; b += ch) for (let a = 0; a < n; a++) if (r() < 0.15) { g.fillStyle = lit ? (T.win[r() < 0.62 ? 0 : 1] || AMB) : "rgba(255,255,255,.9)"; g.fillRect(X - w / 2 + o + a * cw + (cw - lw) / 2, b, lw, lh); }
        }
        g.restore();
        g.strokeStyle = "rgba(27,26,99,.22)"; g.lineWidth = 1; g.stroke(q);
        if (m[2] >= 140 && m[2] <= 200) nodes.push({ x: X, y: by - h - (F === "ant" ? 18 * S : F === "step" ? 16 * S : 0) - 5 });
      });
    });
    stars = []; r = prng(5);
    const n = W < 700 ? 34 : 76;
    for (let i = 0; i < n; i++) stars.push({ x: r() * W, y: r() * Math.max(50, by - 250 * S), s: 0.7 + r(), p: r() * 6.28, v: 0.3 + r() * 0.7 });
    // x at time zero, speed (negative drives left on the far side), kind (0 rider, 1 van, 2 sedan), narrowest screen that shows it, lane.
    pins = [];
    cars = ([[0.08, 34, 1, 0, 2.4], [0.5, 52, 0, 0, 3.3], [0.3, 45, 2, 0, 1.5], [0.86, -30, 0, 560, -0.4], [0.34, -40, 1, 760, -1], [0.66, -36, 2, 1000, -0.1], [0.74, 43, 0, 1180, 2.8]] as const)
      .map((c) => ({ x0: c[0] * (W + 120), v: c[1] * Math.max(0.8, K), kind: c[2], far: c[1] < 0, min: c[3], o: c[4] }))
      .sort((a, b) => a.o - b.o);
  }

  const dot = (x: number, y: number, rad: number, c: string) => { cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, rad, 0, 6.3); cx.fill(); };
  function rr(x: number, y: number, w: number, h: number, rad: number) { cx.beginPath(); cx.moveTo(x + rad, y); cx.lineTo(x + w - rad, y); cx.quadraticCurveTo(x + w, y, x + w, y + rad); cx.lineTo(x + w, y + h - rad); cx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h); cx.lineTo(x + rad, y + h); cx.quadraticCurveTo(x, y + h, x, y + h - rad); cx.lineTo(x, y + rad); cx.quadraticCurveTo(x, y, x + rad, y); cx.closePath(); }
  const wheel = (x: number) => { dot(x, -2.7, 2.7, INK); dot(x, -2.7, 1, "#fff"); };
  function beam(x: number, y: number) { const g = cx.createLinearGradient(x, 0, x + 17, 0); g.addColorStop(0, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); cx.fillStyle = g; cx.beginPath(); cx.moveTo(x, y - 0.8); cx.lineTo(x + 17, y - 4); cx.lineTo(x + 17, y + 2.6); cx.lineTo(x, y + 0.8); cx.closePath(); cx.fill(); }
  function van() {
    beam(15, -5);
    cx.fillStyle = AMB; rr(-15, -14, 21.5, 11.4, 2.4); cx.fill();
    cx.beginPath(); cx.moveTo(6.5, -11.6); cx.lineTo(10.6, -11.6); cx.quadraticCurveTo(14.6, -11, 15.4, -6.4); cx.lineTo(15.4, -2.6); cx.lineTo(6.5, -2.6); cx.closePath(); cx.fill();
    cx.fillStyle = INK; cx.beginPath(); cx.moveTo(8.4, -10.2); cx.lineTo(10.6, -10.2); cx.quadraticCurveTo(12.6, -9.8, 13.2, -6.8); cx.lineTo(8.4, -6.8); cx.closePath(); cx.fill();
    cx.fillStyle = "#fff"; cx.fillRect(-12, -11.2, 9, 1.5); cx.fillRect(-12, -8.4, 5.5, 1.5);
    wheel(-8.2); wheel(9.6);
  }
  function bike() {
    beam(9.5, -8);
    cx.fillStyle = AMB; rr(-12, -15.4, 7.6, 7.2, 1.5); cx.fill();
    cx.fillStyle = INK; rr(-9.6, -8.2, 13, 3.6, 1.6); cx.fill();
    cx.beginPath(); cx.moveTo(2.2, -4.6); cx.lineTo(5.2, -12.4); cx.lineTo(7.4, -12.4); cx.lineTo(9.2, -4.2); cx.lineTo(6.6, -3.6); cx.lineTo(5.6, -7.4); cx.lineTo(4.6, -4.6); cx.closePath(); cx.fill();
    cx.strokeStyle = INK; cx.lineWidth = 1.5; cx.lineCap = "round"; cx.beginPath(); cx.moveTo(4.6, -12.6); cx.lineTo(8, -13.2); cx.stroke();
    cx.strokeStyle = AMB; cx.lineWidth = 3.4; cx.beginPath(); cx.moveTo(-2.6, -9.4); cx.lineTo(-0.6, -15.6); cx.stroke(); cx.lineWidth = 1.8; cx.beginPath(); cx.moveTo(-0.4, -14.6); cx.lineTo(5.4, -12.6); cx.stroke();
    cx.strokeStyle = INK; cx.lineWidth = 2.2; cx.beginPath(); cx.moveTo(-2.4, -8.6); cx.lineTo(2.2, -7.4); cx.lineTo(2.4, -4.4); cx.stroke();
    dot(-0.2, -18.6, 2.7, "#fff"); cx.fillStyle = INK; cx.fillRect(0.6, -19, 2.2, 1.5);
    wheel(-6.6); wheel(7.4);
  }
  function sedan() {
    beam(16.2, -5.4);
    cx.beginPath(); cx.moveTo(-16, -3.4); cx.lineTo(-16, -6.4); cx.quadraticCurveTo(-16, -8, -13.6, -8.2); cx.lineTo(-9.6, -8.5); cx.lineTo(-6, -12.3); cx.quadraticCurveTo(-5.4, -12.9, -4.4, -12.9); cx.lineTo(3.4, -12.9); cx.quadraticCurveTo(4.6, -12.9, 5.4, -12.1); cx.lineTo(9.4, -8.5); cx.lineTo(13.6, -7.9); cx.quadraticCurveTo(16.4, -7.3, 16.4, -5); cx.lineTo(16.4, -3.4); cx.quadraticCurveTo(16.4, -2.6, 15.6, -2.6); cx.lineTo(-15.2, -2.6); cx.quadraticCurveTo(-16, -2.6, -16, -3.4); cx.closePath();
    cx.fillStyle = "#fff"; cx.fill(); cx.strokeStyle = INK; cx.lineWidth = 0.9; cx.stroke();
    cx.fillStyle = INK; cx.beginPath(); cx.moveTo(-8, -8.7); cx.lineTo(-5.5, -11.6); cx.lineTo(-1.3, -11.6); cx.lineTo(-1.3, -8.7); cx.closePath(); cx.fill();
    cx.beginPath(); cx.moveTo(0, -8.7); cx.lineTo(0, -11.6); cx.lineTo(3.3, -11.6); cx.lineTo(7.3, -8.7); cx.closePath(); cx.fill();
    cx.fillStyle = AMB; cx.fillRect(-14.6, -6.2, 29.4, 1.7); dot(15.3, -6.7, 0.9, AMB);
    wheel(-9.6); wheel(9.8);
  }
  function pin(x: number, y: number, k: number, a: number) {
    cx.save(); cx.globalAlpha = a; cx.translate(x, y); cx.scale(k, k);
    cx.beginPath(); cx.moveTo(0, 0); cx.bezierCurveTo(-2.4, -4.6, -6.4, -7, -6.4, -11.6); cx.arc(0, -11.6, 6.4, Math.PI, 0); cx.bezierCurveTo(6.4, -7, 2.4, -4.6, 0, 0); cx.closePath();
    cx.fillStyle = AMB; cx.fill(); cx.strokeStyle = "rgba(27,26,99,.55)"; cx.lineWidth = 0.9; cx.stroke(); dot(0, -11.6, 2.5, "#fff"); cx.restore();
  }
  const DRAW = [bike, van, sedan];

  // A location pin drops onto a tower for a moment when a vehicle passes it.
  function traffic(t: number, dx: number) {
    const u = Math.max(0.82, K) * (M < 1 ? 1.05 : 1.3), span = W + 120;
    for (const c of cars) {
      if (c.min > W) continue;
      const x = (((c.x0 + (still ? 0 : c.v * t)) % span) + span) % span - 60, y = by + c.o * u, k = u * (c.far ? 0.84 : 1);
      if (!still && t - lastPin > 2.1 && pins.length < 2 && c.px !== undefined && Math.abs(x - c.px) < 40)
        for (const nd of nodes) if ((c.px - nd.x) * (x - nd.x) < 0 && nd.x > 30 && nd.x < W - 30 && !nd.on && Math.random() < 0.6) { nd.on = 1; pins.push({ n: nd, s: t }); lastPin = t; break; }
      c.px = x;
      cx.save(); cx.translate(x + dx, y); cx.scale(k * (c.v < 0 ? -1 : 1), k); DRAW[c.kind](); cx.restore();
    }
    if (still) { for (let i = 1; i < nodes.length; i += 3) if (nodes[i].x > 30 && nodes[i].x < W - 30) pin(nodes[i].x + dx, nodes[i].y + 2, u, 1); return; }
    for (let i = pins.length - 1; i >= 0; i--) {
      const P = pins[i], e = t - P.s, a = e > 2.6 ? Math.max(0, 1 - (e - 2.6) / 0.6) : 1, q = Math.min(1, e / 0.34), pop = q < 1 ? 1.16 * q * (2 - q) - (q > 0.7 ? (q - 0.7) * 0.53 : 0) : 1;
      if (e > 3.2) { P.n.on = 0; pins.splice(i, 1); continue; }
      if (e > 0.2 && e < 1.4) { cx.beginPath(); cx.arc(P.n.x + dx, P.n.y + 2, 2 + (e - 0.2) * 15 * u, 0, 6.3); cx.strokeStyle = `rgba(${ARGB},${0.7 * (1 - (e - 0.2) / 1.2)})`; cx.lineWidth = 1.2; cx.stroke(); }
      pin(P.n.x + dx, P.n.y + 2 - (1 - q) * 10 * u, u * pop, a);
    }
  }

  function frame(now: number) {
    raf = 0;
    if (!W) return;
    if (!still && now - last < 32) { raf = requestAnimationFrame(frame); return; }
    last = now;
    const t = now / 1000, wt = H - by;
    px += (gx - px) * 0.05;
    const drift = still ? 0 : Math.sin(t * 0.12) * 0.45 + px, sc = still ? 0 : Math.min(1, window.scrollY / Math.max(1, H)), fx = drift * 18 * K;
    cx.clearRect(0, 0, W, H);
    cx.fillStyle = "#fff";
    for (const s of stars) { cx.globalAlpha = (still ? 0.5 : 0.22 + 0.42 * (0.5 + 0.5 * Math.sin(t * s.v + s.p))) * T.star; cx.fillRect(s.x, s.y, s.s, s.s); }
    cx.globalAlpha = 1;
    cx.drawImage(L[0], -pad + drift * 5 * K, sc * 22 * K, W + 2 * pad, H);
    cx.drawImage(L[1], -pad + drift * 10 * K, sc * 12 * K, W + 2 * pad, H);
    let g = cx.createLinearGradient(0, by - 90 * S, 0, by); g.addColorStop(0, `rgba(${T.haze},0)`); g.addColorStop(1, `rgba(${T.haze},.3)`); cx.fillStyle = g; cx.fillRect(0, by - 90 * S, W, 90 * S);
    cx.drawImage(L[2], -pad + fx, 0, W + 2 * pad, H);
    g = cx.createLinearGradient(0, by, 0, H); g.addColorStop(0, T.wat[0]); g.addColorStop(1, T.wat[1]); cx.fillStyle = g; cx.fillRect(0, by, W, wt);
    cx.save(); cx.beginPath(); cx.rect(0, by, W, wt); cx.clip(); cx.globalAlpha = 0.3; cx.translate(0, 2 * by); cx.scale(1, -1); cx.drawImage(L[2], -pad + fx, 0, W + 2 * pad, H); cx.restore();
    g = cx.createLinearGradient(0, by, 0, H); g.addColorStop(0, `rgba(${T.veil},.05)`); g.addColorStop(1, `rgba(${T.veil},.96)`); cx.fillStyle = g; cx.fillRect(0, by, W, wt);
    cx.fillStyle = "rgba(255,255,255,.5)"; cx.fillRect(0, by, W, 1);
    traffic(t, fx);
    if (!still && seen && !document.hidden) raf = requestAnimationFrame(frame);
  }
  const run = () => { if (!raf && W) raf = requestAnimationFrame(frame); };
  function size(force = false) {
    const q = cv.getBoundingClientRect();
    if (!q.width || !q.height) return;
    if (!force && Math.abs(q.width - W) < 1 && Math.abs(q.height - H) < 1) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = q.width; H = q.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const base = Math.min(1.15, Math.max(0.6, W / 1400));
    S = base * M; K = Math.min(1.1, Math.max(0.75, base)); by = H - (M < 1 ? 34 : 46) * K;
    build(); last = 0; run();
  }

  const ro = new ResizeObserver(() => size());
  ro.observe(cv);
  const io = new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; if (seen) run(); });
  io.observe(cv);
  const onVis = () => { if (!document.hidden) run(); };
  const onMove = (e: PointerEvent) => { if (e.pointerType === "touch" || !W) return; gx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1)); };
  document.addEventListener("visibilitychange", onVis);
  if (!still) window.addEventListener("pointermove", onMove, { passive: true });
  document.fonts?.ready.then(() => size());
  size(true);

  return () => {
    ro.disconnect(); io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointermove", onMove);
    if (raf) cancelAnimationFrame(raf);
  };
}
