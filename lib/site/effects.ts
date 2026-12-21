// Page behaviour for the site design, ported from the approved HTML prototype. Pages render as Server
// Components; this progressively enhances their markup and tears everything down on route change.
// Every loop pauses off screen and when the tab is hidden, and nothing moves under prefers-reduced-motion.

type Cleanup = () => void;

class Bag {
  private fns: Cleanup[] = [];
  add(fn: Cleanup) { this.fns.push(fn); }
  on<K extends keyof WindowEventMap>(t: Window, type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions): void;
  on<K extends keyof DocumentEventMap>(t: Document, type: K, fn: (e: DocumentEventMap[K]) => void, opts?: AddEventListenerOptions): void;
  on<K extends keyof HTMLElementEventMap>(t: Element, type: K, fn: (e: HTMLElementEventMap[K]) => void, opts?: AddEventListenerOptions): void;
  on(t: EventTarget, type: string, fn: (e: never) => void, opts?: AddEventListenerOptions) {
    t.addEventListener(type, fn as EventListener, opts);
    this.fns.push(() => t.removeEventListener(type, fn as EventListener, opts));
  }
  every(fn: () => void, ms: number) { const id = window.setInterval(fn, ms); this.fns.push(() => clearInterval(id)); return id; }
  later(fn: () => void, ms: number) { const id = window.setTimeout(fn, ms); this.fns.push(() => clearTimeout(id)); return id; }
  watch(el: Element, cb: (visible: boolean) => void, opts: IntersectionObserverInit = { threshold: 0.15 }) {
    const io = new IntersectionObserver((es) => cb(es[es.length - 1].isIntersecting), opts);
    io.observe(el); this.fns.push(() => io.disconnect());
  }
  run() { this.fns.splice(0).reverse().forEach((f) => { try { f(); } catch { /* element already gone */ } }); }
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const all = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));
const byId = <T extends HTMLElement = HTMLElement>(root: ParentNode, id: string) => root.querySelector<T>(`#${id}`);

/** Smooth scroll to an element, leaving room for the fixed header. */
export function scrollToId(id: string, instant = false) {
  const t = document.getElementById(id);
  if (!t) return;
  window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 96, behavior: instant || reduced() ? "auto" : "smooth" });
}

/* ── Scrollable card rails ── */
function railNav(el: HTMLElement) {
  const nav = document.createElement("div");
  nav.className = "rl-n";
  nav.innerHTML = '<button type="button" aria-label="Previous">←</button><button type="button" aria-label="Next">→</button>';
  el.appendChild(nav);
  return nav;
}

function rails(root: ParentNode, bag: Bag, still: boolean) {
  all(".rail", root).forEach((el) => {
    const tr = el.querySelector<HTMLElement>(".rl-t");
    if (!tr) return;
    let cards = Array.from(tr.children) as HTMLElement[];
    const nav = railNav(el);
    const prev = nav.children[0] as HTMLButtonElement, next = nav.children[1] as HTMLButtonElement;
    const clones: Element[] = [];
    let tick = false, pl = 0, down = false, drag = false, x0 = 0, s0 = 0, skip = false;
    const speed = still ? 0 : Number(el.getAttribute("data-auto")) || 0;
    let span = 0, pos = 0, hold = 0, over = false, seen = false, t0 = 0, raf = 0;
    if (speed) {
      cards.forEach((c) => {
        const k = c.cloneNode(true) as HTMLElement;
        k.setAttribute("aria-hidden", "true");
        all("a,button", k).forEach((a) => { a.tabIndex = -1; });
        tr.appendChild(k); clones.push(k);
      });
      el.classList.add("auto");
      cards = Array.from(tr.children) as HTMLElement[];
    }
    const pr = document.createElement("div");
    pr.className = "rl-p"; pr.setAttribute("aria-hidden", "true"); pr.innerHTML = "<i></i>";
    nav.appendChild(pr);
    const bar = pr.firstChild as HTMLElement;
    tr.tabIndex = 0; tr.setAttribute("role", "group");
    const label = el.getAttribute("aria-label"); if (label) tr.setAttribute("aria-label", label);
    bag.add(() => { nav.remove(); clones.forEach((c) => c.remove()); el.classList.remove("auto"); if (raf) cancelAnimationFrame(raf); });

    const target = (i: number) => cards[i].offsetLeft - pl;
    const near = () => { const x = tr.scrollLeft; let b = 0, bd = 1e9; cards.forEach((_, i) => { const d = Math.abs(target(i) - x); if (d < bd) { bd = d; b = i; } }); return b; };
    const go = (i: number) => { i = Math.max(0, Math.min(cards.length - 1, i)); tr.scrollTo({ left: target(i), behavior: still ? "auto" : "smooth" }); };
    const paint = () => {
      tick = false;
      if (!tr.clientWidth) return;
      pl = parseFloat(getComputedStyle(tr).paddingLeft) || 0;
      const max = tr.scrollWidth - tr.clientWidth, x = tr.scrollLeft;
      nav.style.display = max < 4 ? "none" : "";
      prev.disabled = !speed && x < 4; next.disabled = !speed && x > max - 4;
      bar.style.width = `${(tr.clientWidth / tr.scrollWidth) * 100}%`; bar.style.left = `${(x / tr.scrollWidth) * 100}%`;
      if (speed) span = cards[cards.length / 2].offsetLeft - cards[0].offsetLeft;
    };
    const wait = (ms: number) => { hold = Date.now() + ms; };
    bag.on(tr, "scroll", () => { if (!tick) { tick = true; requestAnimationFrame(paint); } }, { passive: true });
    bag.on(prev, "click", () => { wait(3500); go(near() - 1); });
    bag.on(next, "click", () => { wait(3500); go(near() + 1); });
    if (speed) {
      // Cards are doubled; once the first set has passed, the track jumps back by exactly one set.
      bag.on(el, "pointerenter", (e) => { if (e.pointerType === "mouse") over = true; });
      bag.on(el, "pointerleave", () => { over = false; });
      (["touchstart", "wheel", "pointerdown", "keydown"] as const).forEach((n) => bag.on(tr, n, () => wait(3000), { passive: true }));
      bag.watch(el, (v) => { seen = v; });
      const roll = (now: number) => {
        const dt = Math.min(64, now - (t0 || now)); t0 = now;
        if (seen && span && !over && !down && !document.hidden && Date.now() >= hold && document.activeElement !== tr) {
          if (Math.abs(tr.scrollLeft - pos) > 2) pos = tr.scrollLeft;
          pos += (speed * dt) / 1000; if (pos >= span) pos -= span; tr.scrollLeft = pos;
        }
        raf = requestAnimationFrame(roll);
      };
      raf = requestAnimationFrame(roll);
    }
    bag.on(tr, "keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(near() + (e.key === "ArrowRight" ? 1 : -1)); } });
    bag.on(tr, "pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; down = true; drag = false; x0 = e.clientX; s0 = tr.scrollLeft; });
    bag.on(window, "pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!drag && Math.abs(dx) > 6) { drag = true; tr.classList.add("drag"); }
      if (drag) tr.scrollLeft = s0 - dx;
    });
    bag.on(window, "pointerup", () => {
      if (!down) return; down = false;
      if (drag) { drag = false; skip = true; window.setTimeout(() => { skip = false; }, 60); const n = near(); tr.classList.remove("drag"); go(n); }
    });
    bag.on(tr, "click", (e) => { if (skip) { e.preventDefault(); e.stopPropagation(); } }, { capture: true });
    bag.on(tr, "dragstart", (e) => e.preventDefault());
    const ro = new ResizeObserver(paint); ro.observe(tr); bag.add(() => ro.disconnect());
    paint();
  });
}

/* ── 3D carousel of tall cards ── */
type RingApi = { cards: HTMLElement[]; go: (i: number, user?: boolean) => void; next: () => void; pause: (v: boolean) => void };

function ring(el: HTMLElement, bag: Bag, still: boolean, onAct?: (i: number, card: HTMLElement) => void): RingApi | null {
  const st = el.querySelector<HTMLElement>(".ring-s");
  if (!st) return null;
  const cards = Array.from(st.children) as HTMLElement[], n = cards.length;
  let act = 0, hold = 0, hov = false, paused = false, seen = false, x0: number | null = null, moved = false, wheelAt = 0;
  const every = Number(el.getAttribute("data-auto")) || 0, once = el.hasAttribute("data-once"), far = n > 4 ? 2 : 1;
  let auto = every;
  const wide = el.hasAttribute("data-wide"), s1 = wide ? 90 : 74, s2 = wide ? 166 : 134;
  const nav = railNav(el);
  bag.add(() => nav.remove());
  let dots: HTMLElement | null = null, cnt: HTMLElement | null = null, bar: HTMLElement | null = null;
  const touch = () => { hold = Date.now() + 12000; if (once) auto = 0; };
  if (n <= 5) {
    dots = document.createElement("div"); dots.className = "ring-d";
    cards.forEach((c, i) => {
      const b = document.createElement("button"), h = c.querySelector("h3");
      b.type = "button"; b.textContent = `0${i + 1}`; b.setAttribute("aria-label", `Show ${h ? h.textContent : `card ${i + 1}`}`);
      b.addEventListener("click", () => { touch(); go(i); });
      dots!.appendChild(b);
    });
    nav.appendChild(dots);
  } else {
    cnt = document.createElement("span"); cnt.className = "lb"; nav.appendChild(cnt);
    const pr = document.createElement("div"); pr.className = "rl-p"; pr.setAttribute("aria-hidden", "true"); pr.innerHTML = "<i></i>"; nav.appendChild(pr);
    bar = pr.firstChild as HTMLElement;
  }
  function go(i: number) {
    act = ((i % n) + n) % n;
    cards.forEach((c, k) => {
      let d = (((k - act) % n) + n) % n;
      if (d > n / 2) d -= n;
      const m = Math.abs(d), sg = d < 0 ? -1 : 1, back = m > far;
      c.style.transform = m * 2 === n ? "translateZ(-520px)" : back ? `translateX(${sg * 150}%) translateZ(-520px)` : m === 2 ? `translateX(${sg * s2}%) translateZ(-330px) rotateY(${-sg * 40}deg)` : `translateX(${d * s1}%) translateZ(${-m * 170}px) rotateY(${-d * 32}deg)`;
      c.style.opacity = String(back ? 0 : m === 2 ? 0.36 : m ? 0.72 : 1);
      c.style.zIndex = String(4 - Math.min(m, 4)); c.style.pointerEvents = back ? "none" : "";
      c.classList.toggle("act", !m);
      if (back) c.setAttribute("aria-hidden", "true"); else c.removeAttribute("aria-hidden");
      if (c.tagName === "A") c.tabIndex = m ? -1 : 0;
      dots?.children[k].setAttribute("aria-current", m ? "false" : "true");
    });
    if (cnt && bar) { cnt.textContent = `${act < 9 ? "0" : ""}${act + 1} / ${n < 10 ? "0" : ""}${n}`; bar.style.width = `${100 / n}%`; bar.style.left = `${(act * 100) / n}%`; }
    onAct?.(act, cards[act]);
  }
  bag.on(nav.children[0], "click", () => { touch(); go(act - 1); });
  bag.on(nav.children[1], "click", () => { touch(); go(act + 1); });
  bag.on(el, "keydown", (e) => { if (e.target !== el) return; if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); touch(); go(act + (e.key === "ArrowRight" ? 1 : -1)); } });
  bag.on(st, "pointerdown", (e) => { x0 = e.clientX; moved = false; touch(); });
  bag.on(st, "pointermove", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 8) moved = true; });
  const end = (e: PointerEvent) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(act + (dx < 0 ? 1 : -1)); };
  bag.on(st, "pointerup", end);
  bag.on(st, "pointercancel", () => { x0 = null; });
  bag.on(st, "pointerleave", (e) => { if (e.pointerType === "mouse") end(e); });
  cards.forEach((c, i) => {
    bag.on(c, "click", (e) => { if (moved) { e.preventDefault(); return; } if (i !== act) { e.preventDefault(); touch(); go(i); } });
    bag.on(c, "dragstart", (e) => e.preventDefault());
  });
  bag.on(st, "wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
    e.preventDefault();
    const t = Date.now(); if (t - wheelAt < 520) return; wheelAt = t; touch(); go(act + (e.deltaX > 0 ? 1 : -1));
  }, { passive: false });
  bag.on(el, "pointerenter", () => { hov = true; });
  bag.on(el, "pointerleave", () => { hov = false; });
  if (every && !still) {
    bag.watch(el, (v) => { seen = v; });
    bag.every(() => { if (auto && seen && !hov && !paused && !document.hidden && Date.now() >= hold && document.activeElement !== el) go(act + 1); }, every);
  }
  go(0);
  return { cards, go: (i, user) => { if (user) touch(); go(i); }, next: () => { touch(); go(act + 1); }, pause: (v) => { paused = v; } };
}

/* ── Home: the four service models drive the detail panel ── */
const MODELS: Record<string, [string, string, string[], [string, string][]]> = {
  dedicated: ["Dedicated logistics", "Branded riders, a ring-fenced fleet and dark-store hubs, only for you.", ["Branded fleet", "Dedicated warehouse", "Dark stores", "SLA-bound", "Custom KPIs"], [["You pay", "Reserved capacity"], ["Live in", "8 to 12 weeks"]]],
  ondemand: ["On-demand logistics", "Delivery, fulfilment and storage from riders, vehicles and warehouses already running. Pay for what you use.", ["Same-day and express", "Scheduled", "Surge capacity", "Bulk and batch", "Fulfilment", "Storage"], [["You pay", "Per delivery"], ["Live in", "Day one"]]],
  managed: ["Managed services", "We build your app or website, then run every order behind it.", ["App and web build", "Network design", "Warehouse ops", "Fleet management", "Custom SLAs"], [["You pay", "One contract"], ["You get", "App, web and fleet"]]],
  saas: ["Software as a service", "The platform our own control room uses, licensed to you.", ["Dispatch console", "Rider app", "Tracking pages", "TMS and WMS", "API-first"], [["You pay", "Monthly licence"], ["Live in", "24-hour sandbox"]]],
};

function homeModels(root: ParentNode, bag: Bag, still: boolean) {
  const el = byId(root, "ring");
  if (!el) return;
  const nn = byId(root, "cf-n"), tt = byId(root, "cf-t"), pp = byId(root, "cf-p"), cc = byId(root, "cf-c"), aa = byId<HTMLAnchorElement>(root, "cf-a"), mm = byId(root, "cf-m");
  const ix = all<HTMLButtonElement>("#ix button", root);
  const R = ring(el, bag, still, (i, card) => {
    ix.forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
    const k = card.getAttribute("data-k") ?? "", d = MODELS[k];
    if (!d || !nn || !tt || !pp || !cc || !aa) return;
    nn.textContent = `0${i + 1} / 04`; tt.textContent = d[0]; pp.textContent = d[1];
    aa.setAttribute("data-tab", k); aa.setAttribute("href", `/services?tab=${k}#s-deck`);
    cc.replaceChildren(...d[2].map((x) => { const li = document.createElement("li"); li.textContent = x; return li; }));
    mm?.replaceChildren(...d[3].map((x) => {
      const w = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.className = "lb"; dt.textContent = x[0]; dd.textContent = x[1]; w.append(dt, dd); return w;
    }));
  });
  ix.forEach((b, k) => bag.on(b, "click", () => R?.go(k, true)));
}

/* ── Managed services showcase: store, order, rider, delivered, then the next kind of store ── */
function managed(root: ParentNode, bag: Bag, still: boolean) {
  const el = byId(root, "s-managed");
  if (!el) return;
  const tabs = all<HTMLButtonElement>(".tabs button", el), vs = all(".mg-v", el), st = all(".mg-p li", el);
  let v = 0, s = 0, seen = false, hold = 0, tm = 0;
  const paint = () => {
    el.setAttribute("data-step", String(s));
    st.forEach((li, i) => { li.classList.toggle("cur", i === s); li.classList.toggle("done", i < s); });
    vs.forEach((x, i) => x.classList.toggle("on", i === v));
    tabs.forEach((b, i) => b.setAttribute("aria-pressed", i === v ? "true" : "false"));
  };
  const tick = () => {
    if (!seen || document.hidden) return;
    if (s < 3) s++; else { s = 0; if (Date.now() > hold) v = (v + 1) % vs.length; }
    paint();
  };
  const restart = () => { clearInterval(tm); if (!still) tm = window.setInterval(tick, 2600); };
  bag.add(() => clearInterval(tm));
  tabs.forEach((b, i) => bag.on(b, "click", () => { v = i; s = 0; hold = Date.now() + 30000; paint(); restart(); }));
  st.forEach((li, i) => { const b = li.querySelector("button"); if (b) bag.on(b, "click", () => { s = i; hold = Date.now() + 30000; paint(); restart(); }); });
  bag.watch(el, (x) => { seen = x; });
  paint(); restart();
}

/* ── Services: one tabbed deck for the four models ── */
function deck(root: ParentNode, bag: Bag): ((k: string) => boolean) | null {
  const d = byId(root, "deck");
  if (!d) return null;
  const btns = all<HTMLButtonElement>(".tabs button", d), pns = all(".pn", d);
  const pick = (k: string) => {
    if (!pns.some((p) => p.getAttribute("data-k") === k)) return false;
    btns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-k") === k ? "true" : "false"));
    pns.forEach((p) => p.classList.toggle("on", p.getAttribute("data-k") === k));
    return true;
  };
  btns.forEach((b) => bag.on(b, "click", () => pick(b.getAttribute("data-k") ?? "")));
  return pick;
}

/* ── Order journey storyboard ── */
function journey(root: ParentNode, bag: Bag, still: boolean) {
  const path = byId(root, "jr-path") as unknown as SVGPathElement | null, rider = byId(root, "jr-rider"), jr = byId(root, "jr");
  const bar = byId(root, "jr-dots"), stt = byId(root, "jr-stt"), eta = byId(root, "jr-eta"), store = byId(root, "jr-store");
  const home = byId(root, "jr-home")?.querySelector("circle");
  if (!path || !rider || !jr || !bar || !stt || !eta || !store || !home) return;
  const steps = all("#jr-steps li", root), dots = all("#jr-dots span", root);
  const fS = 270 / 706, mid = fS + (1 - fS) * 0.55;
  const seq: [number, number, number][] = [[1900, 0, 0], [2400, 0, fS], [2600, fS, mid], [2600, mid, 1], [3000, 1, 1]];
  const total = seq.reduce((n, s) => n + s[0], 0);
  const names = ["Received", "Picked up", "In transit", "Out for delivery", "Delivered"];
  const etas = ["Estimated delivery today by 3:00 PM", "Rider assigned and leaving the store", "Stacked with two nearby drops · ETA 2:52 PM", "Arriving in 4 minutes · tracking link sent", "Delivered 2:48 PM · photo and signature captured"];
  let len = 0, T = 0, last = 0, stage = -1, seen = false, raf = 0;
  const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const at = (t: number) => { let i = 0; while (i < seq.length - 1 && t >= seq[i][0]) { t -= seq[i][0]; i++; } const s = seq[i]; return { i, f: s[1] + (s[2] - s[1]) * ease(Math.min(1, t / s[0])) }; };
  const draw = (f: number) => {
    if (!len) { try { len = path.getTotalLength(); } catch { len = 0; } if (!len) return; path.style.strokeDasharray = String(len); }
    const p = path.getPointAtLength(f * len);
    rider.setAttribute("transform", `translate(${p.x} ${p.y})`); path.style.strokeDashoffset = String(len * (1 - f));
  };
  const setStage = (i: number) => {
    if (i === stage) return; stage = i;
    steps.forEach((li, k) => { li.className = k < i ? "done" : k === i ? "cur" : ""; });
    dots.forEach((d, k) => { d.className = k < i ? "done" : k === i ? "cur" : ""; });
    bar.style.setProperty("--f", String(i / 4));
    stt.textContent = names[i]; stt.className = `stt${i === 0 ? " nw" : i === 4 ? " ok" : ""}`;
    eta.textContent = etas[i];
    store.style.opacity = i < 2 ? "1" : ".35";
    home.setAttribute("fill", i === 4 ? "#0E9D6F" : "#fff"); home.setAttribute("stroke", i === 4 ? "#0E9D6F" : "var(--ink)");
  };
  const frame = (now: number) => {
    raf = 0; if (!last) last = now; const dt = Math.min(120, now - last); last = now;
    T = (T + dt) % total; const a = at(T); draw(a.f); setStage(a.i);
    if (seen && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const go = () => { if (!raf && !still) { last = 0; raf = requestAnimationFrame(frame); } };
  bag.add(() => { if (raf) cancelAnimationFrame(raf); });
  all<HTMLButtonElement>("#jr-steps button", root).forEach((b) => bag.on(b, "click", () => {
    const s = Number(b.getAttribute("data-s")); let t = 0;
    for (let k = 0; k < s; k++) t += seq[k][0];
    T = t + (s === 0 || s === 4 ? 0 : seq[s][0] * 0.35);
    const a = at(T); draw(a.f); setStage(a.i);
  }));
  if (still) { draw(1); setStage(4); } else { draw(0); setStage(0); }
  bag.watch(jr, (v) => { seen = v; if (v) { if (still) draw(stage === 4 ? 1 : at(T).f); else go(); } });
  bag.on(document, "visibilitychange", () => { if (!document.hidden && seen) go(); });
}

/* ── Dispatch: unstacked vs optimised route demo ── */
function routeDemo(root: ParentNode, bag: Bag, still: boolean) {
  const rt = byId(root, "rt"), st = byId(root, "rt-st");
  if (!rt || !st) return;
  const btns = all<HTMLButtonElement>(".tabs button", rt), dds = all(".rt-m dd", rt);
  let user = false, timer = 0;
  const set = (m: number) => {
    rt.setAttribute("data-m", String(m)); st.textContent = m ? "Stacked" : "Unstacked";
    btns.forEach((b) => b.setAttribute("aria-pressed", Number(b.getAttribute("data-m")) === m ? "true" : "false"));
    dds.forEach((d) => { d.textContent = (m ? d.getAttribute("data-v") : d.getAttribute("data-b")) ?? ""; });
  };
  bag.add(() => clearTimeout(timer));
  btns.forEach((b) => bag.on(b, "click", () => { user = true; clearTimeout(timer); set(Number(b.getAttribute("data-m"))); }));
  const loop = (m: number) => { if (user) return; set(m); timer = window.setTimeout(() => loop(m ? 0 : 1), m ? 7000 : 2600); };
  bag.watch(rt, (v) => { clearTimeout(timer); if (v && !user && !still) loop(0); else if (!user) set(1); });
}

/* ── Products: the carousel picks the product on the stage ── */
function productStage(root: ParentNode, bag: Bag, still: boolean): ((k: string) => boolean) | null {
  const sc = byId(root, "sc"), el = byId(root, "pr2");
  if (!sc || !el) return null;
  const panels = all(".sp", sc);
  const R = ring(el, bag, still, (_, card) => { const k = card.getAttribute("data-k"); panels.forEach((p) => p.classList.toggle("on", p.getAttribute("data-k") === k)); });
  if (!R) return null;
  bag.on(sc, "pointerenter", () => R.pause(true));
  bag.on(sc, "pointerleave", () => R.pause(false));
  all("[data-next]", sc).forEach((b) => bag.on(b, "click", () => R.next()));
  return (k: string) => { const i = R.cards.findIndex((c) => c.getAttribute("data-k") === k); if (i < 0) return false; R.go(i, true); return true; };
}

/* ── Small toggles: pricing period, FAQ topic, folds ── */
function toggles(root: ParentNode, bag: Bag) {
  const bill = byId(root, "bill");
  if (bill) bag.on(bill, "click", (e) => {
    const b = (e.target as Element).closest("button"); if (!b) return;
    all("button", bill).forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    all("[data-m][data-y]", root).forEach((s) => { s.textContent = s.getAttribute(`data-${b.getAttribute("data-b")}`) ?? s.textContent; });
  });
  const fqt = byId(root, "fq-t");
  if (fqt) bag.on(fqt, "click", (e) => {
    const b = (e.target as Element).closest("button"); if (!b) return;
    const g = b.getAttribute("data-g");
    all("button", fqt).forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    all<HTMLDetailsElement>("#fq details", root).forEach((d) => { d.hidden = !(g === "all" || d.getAttribute("data-g") === g); });
  });
  all<HTMLButtonElement>(".more-b", root).forEach((b) => {
    const m = b.parentElement; if (!m) return;
    const t0 = b.textContent, t1 = b.getAttribute("data-less");
    b.setAttribute("aria-expanded", "false");
    bag.on(b, "click", () => { const o = m.classList.toggle("open"); b.setAttribute("aria-expanded", o ? "true" : "false"); if (t1) b.textContent = o ? t1 : t0; });
  });
}

/* ── Decoration: tilt, count-up, on-screen motion, reveal fallback, SVG colours ── */
function decoration(root: ParentNode, bag: Bag, still: boolean) {
  if (!still && window.matchMedia("(hover: hover)").matches) all(".hv", root).forEach((c) => {
    bag.on(c, "pointermove", (e) => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`; });
    bag.on(c, "pointerleave", () => { c.style.transform = ""; });
  });
  if (!still) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target as HTMLElement, to = Number(el.getAttribute("data-to")), dec = Number(el.getAttribute("data-dec") || 0), s = performance.now();
      const step = (n: number) => { const p = Math.min(1, Math.max(0, (n - s) / 1400)), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = v.toFixed(dec); if (p < 1) requestAnimationFrame(step); };
      step(s);
    }), { threshold: 0.6 });
    all("[data-to]", root).forEach((el) => io.observe(el));
    bag.add(() => io.disconnect());
  } else {
    all<SVGSVGElement>("svg", root as Element).forEach((s) => { try { s.setCurrentTime?.(1.4); s.pauseAnimations?.(); } catch { /* not an animated svg */ } });
  }
  const live = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting)), { rootMargin: "140px 0px" });
  all("[data-live]", root).forEach((e) => live.observe(e));
  bag.add(() => live.disconnect());
  if (!CSS.supports("animation-timeline: view()")) {
    const els = all(".rv", root);
    if (still) els.forEach((e) => e.classList.add("in"));
    else {
      const ro = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
      els.forEach((e, i) => { e.style.transitionDelay = `${(i % 3) * 70}ms`; ro.observe(e); });
      bag.add(() => ro.disconnect());
    }
  }
  // SMIL fills cannot read CSS variables, so resolve their colour lists once.
  const probe = document.createElement("i");
  probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
  document.body.appendChild(probe);
  all("animate[data-cv]", root).forEach((a) => {
    a.setAttribute("values", (a.getAttribute("data-cv") ?? "").split(";").map((c) => { probe.style.color = ""; probe.style.color = c; return getComputedStyle(probe).color; }).join(";"));
  });
  probe.remove();
  // The hero text drifts back and fades as the page scrolls.
  if (!still) {
    let busy = false;
    const upd = () => {
      busy = false;
      const w = document.querySelector<HTMLElement>(".view.on .hero>.w"); if (!w) return;
      const y = window.scrollY, hh = (w.parentElement as HTMLElement).offsetHeight;
      if (y <= 0) { w.style.transform = ""; w.style.opacity = ""; }
      else if (y < hh + 40) { w.style.transform = `translate3d(0,${(y * 0.2).toFixed(1)}px,0)`; w.style.opacity = Math.max(0, 1 - y / (hh * 0.6)).toFixed(3); }
    };
    bag.on(window, "scroll", () => { if (!busy) { busy = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }
}

/**
 * Enhance one page. Reads ?tab=, ?pick= and the hash the way the prototype's links did, and handles
 * same-page links that carry data-tab / data-pick / data-jump without a navigation.
 */
export function initPage(root: HTMLElement): Cleanup {
  const bag = new Bag();
  const still = reduced();
  rails(root, bag, still);
  homeModels(root, bag, still);
  const pr = byId(root, "pring"); if (pr) ring(pr, bag, still);
  managed(root, bag, still);
  const pickTab = deck(root, bag);
  journey(root, bag, still);
  routeDemo(root, bag, still);
  const pickProduct = productStage(root, bag, still);
  toggles(root, bag);
  decoration(root, bag, still);

  const q = new URLSearchParams(window.location.search);
  const tab = q.get("tab"), pick = q.get("pick");
  if (tab && pickTab) pickTab(tab);
  if (pick && pickProduct) pickProduct(pick);
  if (window.location.hash.length > 1) bag.later(() => scrollToId(decodeURIComponent(window.location.hash.slice(1))), 120);

  bag.on(root, "click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
    const t = a.getAttribute("data-tab"), p = a.getAttribute("data-pick"), id = url.hash.slice(1);
    if (!t && !p && !id) return;
    e.preventDefault();
    if (t) pickTab?.(t);
    if (p) pickProduct?.(p);
    if (id) scrollToId(id);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  });
  return () => bag.run();
}

/* ── Site chrome: header, menus, announcement bar, scroll progress, smooth wheel ── */
export function initChrome(): Cleanup {
  const bag = new Bag();
  const still = reduced();
  const nv = document.getElementById("nv"), sheet = document.getElementById("sheet"), mb = document.getElementById("mb");
  if (nv && sheet && mb) {
    const nvn = nv.querySelector("nav"), nvh = nv.querySelector<HTMLElement>(".nv-h"), dds = all(".nv .dd");
    const tone = () => nv.classList.toggle("top", window.scrollY <= 24 && sheet.hidden);
    const menu = (open: boolean) => { sheet.hidden = !open; mb.setAttribute("aria-expanded", open ? "true" : "false"); mb.setAttribute("aria-label", open ? "Close menu" : "Open menu"); tone(); };
    const shut = () => dds.forEach((d) => { d.classList.remove("open"); d.querySelector("button")?.setAttribute("aria-expanded", "false"); });
    const pill = (el: Element | null) => {
      if (!nvh || !nvn) return;
      if (!el || !(el as HTMLElement).offsetWidth) { nvh.style.opacity = "0"; return; }
      const r = el.getBoundingClientRect(), p = (nvn.parentElement as HTMLElement).getBoundingClientRect();
      nvh.style.width = `${r.width}px`; nvh.style.height = `${r.height}px`; nvh.style.translate = `${r.left - p.left}px ${r.top - p.top}px`; nvh.style.opacity = "1";
    };
    const rest = () => pill(nvn?.querySelector(".dd.open>button") ?? nvn?.querySelector("a[aria-current],.dd.cur>button") ?? null);
    all("nav>a,nav .dd>button", nv).forEach((x) => { bag.on(x, "mouseenter", () => { nv.classList.remove("shut"); pill(x); }); bag.on(x, "focus", () => pill(x)); });
    if (nvn) bag.on(nvn, "mouseleave", rest);
    bag.on(nv, "mouseleave", () => nv.classList.remove("shut"));
    bag.on(mb, "click", () => menu(sheet.hidden));
    dds.forEach((d) => {
      const b = d.querySelector("button"); if (!b) return;
      bag.on(b, "click", (e) => { e.stopPropagation(); const o = !d.classList.contains("open"); shut(); nv.classList.remove("shut"); if (o) { d.classList.add("open"); b.setAttribute("aria-expanded", "true"); } else b.blur(); rest(); });
    });
    // A click outside closes the wide menus; a click on a link inside one closes it until the pointer moves on.
    bag.on(document, "click", (e) => {
      const t = e.target as Element;
      if (!t.closest(".mp")) shut();
      if (t.closest(".mp a")) { nv.classList.add("shut"); (document.activeElement as HTMLElement | null)?.blur?.(); }
      if (t.closest("#sheet a")) menu(false);
    });
    bag.on(document, "keydown", (e) => { if (e.key === "Escape") { shut(); menu(false); if (nv.contains(document.activeElement)) (document.activeElement as HTMLElement).blur(); rest(); } });
    bag.on(window, "scroll", tone, { passive: true });
    bag.on(window, "resize", rest);
    tone(); requestAnimationFrame(rest);
    (window as Window & { __ajilNavRest?: () => void }).__ajilNavRest = () => { shut(); menu(false); requestAnimationFrame(rest); };
  }

  const bar = document.getElementById("ann");
  const ps = all("#ann-v a");
  const x = document.getElementById("ann-x");
  if (bar && x) {
    bag.on(x, "click", () => { bar.hidden = true; });
    if (!still && ps.length > 1) {
      let i = 0;
      bag.every(() => {
        if (bar.hidden || document.hidden) return;
        const o = ps[i]; i = (i + 1) % ps.length; o.className = "out"; ps[i].className = "on";
        window.setTimeout(() => { o.className = ""; }, 600);
      }, 5200);
    }
  }

  // The scroll position as a road under the header; the van faces the way you scroll.
  const rp = document.getElementById("rp"), van = rp?.querySelector<HTMLElement>(".vh");
  const prog = document.querySelector<HTMLElement>(".prog");
  const tl = CSS.supports("animation-timeline: scroll()");
  if (rp && van) {
    let last = 0, dir = 1, tick = 0, idle = 0;
    const draw = () => {
      tick = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight, y = window.scrollY, p = max > 60 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (Math.abs(y - last) > 1) { dir = y > last ? 1 : -1; last = y; }
      rp.style.setProperty("--p", p.toFixed(4));
      van.style.transform = `translate3d(${(2 + p * Math.max(0, rp.clientWidth - 72)).toFixed(1)}px,0,0) scaleX(${dir})`;
      rp.classList.toggle("go", p > 0.012); rp.classList.toggle("end", p > 0.992);
      rp.classList.add("mv"); clearTimeout(idle); idle = window.setTimeout(() => rp.classList.remove("mv"), 170);
      if (prog && !tl) prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const ask = () => { if (!tick) { tick = requestAnimationFrame(draw); } };
    bag.on(window, "scroll", ask, { passive: true });
    bag.on(window, "resize", ask);
    bag.add(() => clearTimeout(idle));
    ask();
    (window as Window & { __ajilRoute?: () => void }).__ajilRoute = () => {
      window.setTimeout(ask, 60);
      if (still) return;
      rp.classList.remove("zip"); void rp.offsetWidth; rp.classList.add("zip");
      window.setTimeout(() => rp.classList.remove("zip"), 800);
    };
  }

  // Mouse and trackpad wheels ease toward their target; touch keeps native momentum.
  if (!still && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let cur = window.scrollY, tgt = cur, raf = 0, set = cur, t0 = 0;
    const max = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const put = (y: number) => { set = y; window.scrollTo(0, y); };
    const step = (now: number) => {
      const d = tgt - cur, dt = Math.min(64, now - (t0 || now - 16)); t0 = now;
      if (Math.abs(d) < 0.5) { cur = tgt; raf = 0; put(cur); return; }
      cur += d * (1 - Math.exp(-dt / 110)); put(cur); raf = requestAnimationFrame(step);
    };
    bag.on(window, "wheel", (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      for (let el = e.target as Element | null; el && el !== document.body && el.nodeType === 1; el = el.parentElement) {
        if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return;
      }
      e.preventDefault();
      if (!raf) cur = tgt = window.scrollY;
      tgt = Math.max(0, Math.min(max(), tgt + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1)));
      if (!raf) { t0 = 0; raf = requestAnimationFrame(step); }
    }, { passive: false });
    bag.on(window, "scroll", () => { const y = window.scrollY; if (raf && Math.abs(y - set) > 3) { cancelAnimationFrame(raf); raf = 0; } if (!raf) cur = tgt = y; }, { passive: true });
    bag.add(() => { if (raf) cancelAnimationFrame(raf); });
  }
  return () => bag.run();
}

/** Mark the current section in the header for a pathname. */
export function markNav(pathname: string) {
  const nv = document.getElementById("nv");
  if (!nv) return;
  const first = "/" + (pathname.split("/")[1] ?? "");
  all<HTMLAnchorElement>(".nv nav>a, #sheet a", document).forEach((a) => {
    const href = a.getAttribute("href") ?? "";
    if (href === first || (href !== "/" && first === href.split("?")[0].split("#")[0])) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  all(".nv .dd", nv).forEach((d) => {
    const routes = (d.getAttribute("data-r") ?? "").split(" ");
    d.classList.toggle("cur", routes.includes(first));
  });
  const w = window as Window & { __ajilNavRest?: () => void; __ajilRoute?: () => void };
  w.__ajilNavRest?.(); w.__ajilRoute?.();
}
