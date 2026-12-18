// All interactive behaviour and motion for the site, written as plain DOM
// code so the same file powers the Next.js site and the single-file preview.


const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (k: number) => 1 - Math.pow(1 - k, 3);

export function initSite(doc: Document = document): () => void {
  const win = doc.defaultView!;
  const root = doc.documentElement;
  // test switches for phones: ?off=js | pin | fx | anim (comma-separated)
  const off = (win.location.search.match(/[?&]off=([\w,]+)/)?.[1] || "").split(",").filter(Boolean);
  off.forEach((k) => root.classList.add(`off-${k}`));
  if (off.includes("js")) {
    root.classList.add("no-intro", "intro-done");
    doc.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
    return () => {};
  }
  const reduced = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = win.matchMedia("(pointer: fine)").matches;
  const wide = win.matchMedia("(min-width: 901px)");
  const cleanups: (() => void)[] = [];
  const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
    win.addEventListener(t, fn, opts);
    cleanups.push(() => win.removeEventListener(t, fn));
  };
  const later = (fn: () => void, ms: number) => {
    const id = win.setTimeout(fn, ms);
    cleanups.push(() => win.clearTimeout(id));
  };

  /* ---------- intro (once per visit) ---------- */
  const hasIntro = !reduced && !root.classList.contains("no-intro") && !!doc.querySelector(".intro");
  const introEnd = performance.now() + (hasIntro ? 3000 : 0);
  if (hasIntro) {
    root.classList.add("intro-lock");
    later(() => root.classList.remove("intro-lock"), 3100);
    later(() => root.classList.add("intro-done"), 3600);
    try {
      win.sessionStorage.setItem("acd-intro", "1");
    } catch {
      /* storage blocked */
    }
  } else root.classList.add("intro-done");

  /* ---------- full-screen menu ---------- */
  const menuBtns = Array.from(doc.querySelectorAll<HTMLButtonElement>("[data-menu]"));
  const setMenu = (open: boolean) => {
    root.classList.toggle("menu-open", open);
    menuBtns.forEach((b) => b.setAttribute("aria-expanded", String(open)));
  };
  menuBtns.forEach((b) => b.addEventListener("click", () => setMenu(!root.classList.contains("menu-open"))));
  doc.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  on("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  const reveals = doc.querySelectorAll<HTMLElement>("[data-reveal]");
  const reveal = (el: Element) => {
    const wait = el.closest(".hero") ? introEnd - performance.now() : 0;
    if (wait > 0) later(() => el.classList.add("is-in"), wait);
    else el.classList.add("is-in");
  };
  if (reduced) reveals.forEach((el) => el.classList.add("is-in"));
  else {
    const revealIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            reveal(e.target);
            revealIO.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    reveals.forEach((el) => revealIO.observe(el));
    cleanups.push(() => revealIO.disconnect());
  }

  /* ---------- number count-up ---------- */
  const countIO = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        countIO.unobserve(e.target);
        const el = e.target as HTMLElement;
        const to = Number(el.dataset.count);
        const pad = Number(el.dataset.pad || 0);
        const fmt = (n: number) => String(Math.round(n)).padStart(pad, "0");
        if (reduced) return void (el.textContent = fmt(to));
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / 1400);
          el.textContent = fmt(to * ease(k));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    { threshold: 0.6 }
  );
  doc.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => countIO.observe(el));
  cleanups.push(() => countIO.disconnect());

  /* ---------- services on phones: rows light up as they cross the middle ---------- */
  const srows = Array.from(doc.querySelectorAll<HTMLElement>(".srow"));
  if (srows.length) {
    const rowIO = new IntersectionObserver(
      (entries) => {
        if (wide.matches) return;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = srows.indexOf(e.target as HTMLElement);
          srows.forEach((r, j) => {
            r.classList.toggle("is-active", j === i);
            r.classList.toggle("is-done", j < i);
          });
        });
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    srows.forEach((r) => rowIO.observe(r));
    cleanups.push(() => rowIO.disconnect());
  }

  /* ---------- pinned sections ---------- */
  type Pin = { el: HTMLElement; kind: string; last: number };
  const pins: Pin[] = Array.from(doc.querySelectorAll<HTMLElement>("[data-pin]")).map((el) => ({
    el,
    kind: el.classList.contains("method__track") ? "method" : el.classList.contains("services__track") ? "services" : el.classList.contains("about__track") ? "about" : "plain",
    last: -2,
  }));

  // method: Alt / Ctrl / Delete / Enter, one key per stretch of scroll
  const drawLine = (track: HTMLElement, i: number) => {
    const inner = track.querySelector<HTMLElement>(".method__inner");
    const svg = track.querySelector<SVGSVGElement>(".method__line");
    const path = svg?.querySelector("path");
    const dot = svg?.querySelector("circle");
    const key = track.querySelector<HTMLElement>(`.mkey[data-i="${i}"] .mkey__cap`);
    const panel = track.querySelector<HTMLElement>(`.mpanel[data-i="${i}"]`);
    if (!inner || !svg || !path || !dot || !key || !panel || i < 0) return;
    const ir = inner.getBoundingClientRect();
    const kr = key.getBoundingClientRect();
    const pr = panel.getBoundingClientRect();
    const ltr = kr.left < pr.left;
    const x1 = (ltr ? kr.right + 14 : kr.left - 14) - ir.left;
    const y1 = kr.top + kr.height / 2 - ir.top;
    const x3 = (ltr ? pr.left - 18 : pr.right + 18) - ir.left;
    const y3 = pr.top + 22 - ir.top;
    const x2 = x3 + (ltr ? -40 : 40);
    path.setAttribute("d", `M${x1},${y1} L${x2},${y3} L${x3},${y3}`);
    dot.setAttribute("cx", String(x1));
    dot.setAttribute("cy", String(y1));
    const len = path.getTotalLength();
    path.style.transition = "none";
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);
    path.getBoundingClientRect();
    path.style.transition = "";
    path.style.strokeDashoffset = "0";
  };

  const methodStep = (p: Pin, q: number) => {
    const keys = Array.from(p.el.querySelectorAll<HTMLElement>(".mkey"));
    const panels = Array.from(p.el.querySelectorAll<HTMLElement>(".mpanel"));
    const n = keys.length;
    const pos = q * (n + 0.8);
    const finale = pos >= n;
    const i = finale ? n : Math.min(n - 1, Math.floor(pos));
    if (i === p.last) return;
    p.last = i;
    p.el.classList.toggle("is-finale", finale);
    keys.forEach((k, j) => {
      k.classList.toggle("is-active", j === i);
      k.classList.toggle("is-past", j < i);
    });
    panels.forEach((k, j) => k.classList.toggle("is-active", j === i));
    if (!finale) drawLine(p.el, i);
  };

  const ringNames: Map<HTMLElement, string[]> = new Map();
  const servicesStep = (p: Pin, q: number) => {
    const rows = Array.from(p.el.querySelectorAll<HTMLElement>(".srow"));
    const segs = Array.from(p.el.querySelectorAll<SVGElement>(".ring__seg"));
    const n = rows.length;
    if (!wide.matches) return; // phones: rows are lit by their own observer
    const i = Math.min(n - 1, Math.floor(q * n * 1.02));
    if (i === p.last) return;
    p.last = i;
    p.el.classList.toggle("is-complete", i === n - 1);
    rows.forEach((r, j) => {
      r.classList.toggle("is-active", j === i);
      r.classList.toggle("is-done", j < i);
    });
    segs.forEach((s, j) => {
      s.classList.toggle("is-on", j <= i);
      s.classList.toggle("is-active", j === i);
    });
    if (!ringNames.has(p.el)) {
      const holder = p.el.querySelector<HTMLElement>("[data-ring-names]");
      ringNames.set(p.el, JSON.parse(holder?.dataset.ringNames || "[]"));
    }
    const num = p.el.querySelector<HTMLElement>("[data-ring-n]");
    const name = p.el.querySelector<HTMLElement>("[data-ring-name]");
    const k = Math.max(0, i);
    if (num) num.textContent = String(k + 1).padStart(2, "0");
    if (name) {
      name.textContent = ringNames.get(p.el)?.[k] ?? "";
      name.classList.remove("is-swap");
      void name.offsetWidth;
      name.classList.add("is-swap");
    }
  };

  /* ---------- scroll: progress, pins, scrub, nav theme, rail ---------- */
  const navs = Array.from(doc.querySelectorAll<HTMLElement>(".nav"));
  const floats = Array.from(doc.querySelectorAll<HTMLElement>(".wa-float"));
  const progressBars = Array.from(doc.querySelectorAll<HTMLElement>(".progress"));
  const themed = Array.from(doc.querySelectorAll<HTMLElement>("[data-theme]"));
  const railLinks = Array.from(doc.querySelectorAll<HTMLAnchorElement>("[data-rail]"));
  const scrubs = Array.from(doc.querySelectorAll<HTMLElement>("[data-scrub]"));
  const parallax = Array.from(doc.querySelectorAll<HTMLElement>("[data-parallax]"));
  const tracks = Array.from(doc.querySelectorAll<HTMLElement>(".clients__track"));
  let aboutQ = 1;
  let aboutE = 1;
  let aboutOn = false;
  let aboutTrack: HTMLElement | null = null; // the visible About track (set by the pin loop)

  // the black circle of the About section, in viewport pixels (mirrors the CSS clip-path)
  const circle = () => {
    const r = (aboutTrack as HTMLElement).getBoundingClientRect();
    const vw = win.innerWidth;
    const vh = win.innerHeight;
    const small = vw <= 900;
    const pinTop = r.top > 0 ? r.top : Math.min(0, r.bottom - vh);
    const pct = Math.min(small ? 1.6 : 1.5, Math.max(0, ((aboutE - 0.35) * 30.8 + aboutQ * 325) / 100));
    return {
      bottom: r.bottom,
      cx: vw * (small ? 0.72 : 0.7),
      cy: pinTop + vh * (small ? 0.4 : 0.5),
      rad: pct * (Math.hypot(vw, vh) / Math.SQRT2),
    };
  };
  const inCircle = (x: number, y: number) => {
    if (!aboutTrack) return true;
    const c = circle();
    return y >= c.bottom || Math.hypot(x - c.cx, y - c.cy) < c.rad;
  };
  let lastY = win.scrollY;
  let velocity = 0;

  // Loops that only matter while something moves go to sleep when the page is
  // still, and any scroll, pointer move or resize wakes them again.
  let lastActive = performance.now();
  const sleepers = new Set<() => void>();
  const wake = () => {
    lastActive = performance.now();
    if (!sleepers.size) return;
    const list = Array.from(sleepers);
    sleepers.clear();
    list.forEach((fn) => fn());
  };
  const idle = () => performance.now() - lastActive > 1500;
  on("scroll", wake, { passive: true });
  on("pointermove", wake, { passive: true });
  on("touchmove", wake, { passive: true });
  on("resize", wake);
  // layout can still move with nobody touching the page (fonts, intro, images)
  const bodyRO = new ResizeObserver(() => wake());
  bodyRO.observe(doc.body);
  cleanups.push(() => bodyRO.disconnect());
  let ticking = false;

  const themeAt = (y: number, x = win.innerWidth / 2) => {
    for (const s of themed) {
      const r = s.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) {
        if (s.classList.contains("about")) return inCircle(x, y) ? "dark" : "light";
        return s.dataset.theme;
      }
    }
    return "light";
  };

  const growth = (el: HTMLElement, s: number) => {
    const path = el.querySelector<SVGPathElement>(".growth__line");
    const dot = el.querySelector<SVGCircleElement>(".growth__dot");
    const num = el.querySelector<HTMLElement>("[data-growth-n]");
    if (!path || !dot) return;
    const len = path.getTotalLength();
    const k = ease(s);
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len * (1 - k));
    const pt = path.getPointAtLength(len * k);
    dot.setAttribute("cx", pt.x.toFixed(1));
    dot.setAttribute("cy", pt.y.toFixed(1));
    if (num) {
      const from = Number(el.dataset.from);
      const to = Number(el.dataset.to);
      num.textContent = Math.round(from + (to - from) * k).toLocaleString("en-US");
    }
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = win.scrollY;
      const vh = win.innerHeight;
      const max = Math.max(1, root.scrollHeight - vh);
      // set on the bar itself: a custom property on <html> makes every element recalculate each frame
      progressBars.forEach((b) => b.style.setProperty("--progress", String(Math.min(1, y / max))));

      pins.forEach((p) => {
        const r = p.el.getBoundingClientRect();
        if (!r.height) return;
        const q = clamp(-r.top / Math.max(1, r.height - vh));
        const e = clamp((vh - r.top) / vh);
        p.el.style.setProperty("--q", q.toFixed(4));
        p.el.style.setProperty("--e", e.toFixed(4));
        if (p.kind === "about") {
          aboutTrack = p.el;
          aboutQ = q;
          aboutE = e;
          const c = circle();
          aboutOn = q < 0.7 && r.bottom > 0 && c.rad > 0 && c.cy - c.rad < 110;
        }
        if (r.bottom < -vh || r.top > vh * 2) return;
        if (p.kind === "method") methodStep(p, q);
        if (p.kind === "services") servicesStep(p, q);
      });

      scrubs.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (!r.height) return;
        const s = reduced ? 1 : clamp((vh * 0.9 - r.top) / (vh * 0.65));
        el.style.setProperty("--s", s.toFixed(4));
        if (el.classList.contains("growth")) growth(el, s);
      });

      if (!reduced)
        parallax.forEach((el) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--p", ((vh / 2 - (r.top + r.height / 2)) / vh).toFixed(4));
        });

      const vw = win.innerWidth;
      const rtl = root.dir === "rtl";
      const logoDark = themeAt(36, rtl ? vw - 60 : 60) === "dark";
      const rightDark = themeAt(36, rtl ? 120 : vw - 120) === "dark";
      navs.forEach((n) => {
        n.classList.toggle("nav--dark", rightDark);
        n.classList.toggle("nav--dl", logoDark);
        n.classList.toggle("nav--scrolled", y > 12);
        n.classList.toggle("nav--clear", aboutOn);
      });
      const floatTheme = themeAt(vh - 40, rtl ? 80 : vw - 80);
      floats.forEach((f) => f.classList.toggle("wa-float--dark", floatTheme === "dark"));

      let current = "";
      railLinks.forEach((a) => {
        const s = doc.getElementById(a.getAttribute("href")!.slice(1));
        const r = s?.getBoundingClientRect();
        if (r && r.height && r.top <= vh / 2 && r.bottom > vh / 2) current = a.dataset.rail!;
      });
      railLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.rail === current));
      root.classList.toggle("rail-dark", themeAt(vh / 2, rtl ? 19 : vw - 19) === "dark");

      velocity = y - lastY;
      lastY = y;
    });
  };
  on("scroll", onScroll, { passive: true });
  on("resize", () => {
    pins.forEach((p) => (p.last = -2));
    onScroll();
  });
  onScroll();

  // client strip speeds up with scroll and follows its direction
  if (!reduced && tracks.length) {
    let raf = 0;
    let speed = 1;
    let dir = 1;
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      if (Math.abs(velocity) > 0.5) dir = velocity > 0 ? 1 : -1;
      const target = dir * (1 + Math.min(6, Math.abs(velocity) * 0.18));
      speed += (target - speed) * 0.08;
      velocity *= 0.9;
      if (Math.abs(target - speed) < 0.01 && idle()) {
        speed = target;
        tracks.forEach((t) => t.getAnimations().forEach((a) => (a.playbackRate = speed)));
        raf = 0;
        sleepers.add(start);
        return;
      }
      tracks.forEach((t) => t.getAnimations().forEach((a) => (a.playbackRate = speed)));
      raf = requestAnimationFrame(loop);
    };
    start();
    cleanups.push(() => cancelAnimationFrame(raf));
  }

  /* ---------- pointer: hero/footer tilt, custom cursor ---------- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const tilted = Array.from(doc.querySelectorAll<HTMLElement>(".hero, [data-mouse]"));
  let cursor: HTMLElement | null = null;
  const cur = { x: -1000, y: -1000, tx: -1000, ty: -1000 };

  if (!reduced) {
    on(
      "pointermove",
      (e) => {
        mouse.tx = (e.clientX / win.innerWidth) * 2 - 1;
        mouse.ty = -((e.clientY / win.innerHeight) * 2 - 1);
        cur.tx = e.clientX;
        cur.ty = e.clientY;
      },
      { passive: true }
    );

    if (fine) {
      cursor = doc.createElement("div");
      cursor.className = "cursor";
      cursor.setAttribute("aria-hidden", "true");
      doc.body.appendChild(cursor);
      cleanups.push(() => cursor?.remove());
      const hot = "a, button, input, textarea, label, .pcard, .reel, .scard";
      doc.addEventListener("pointerover", (e) => {
        const t = e.target as Element;
        cursor?.classList.toggle("cursor--hot", !!t.closest?.(hot));
        cursor?.classList.toggle("cursor--text", !!t.closest?.("input, textarea"));
      });
      doc.addEventListener("pointerleave", () => cursor?.classList.add("cursor--hide"));
      doc.addEventListener("pointerenter", () => cursor?.classList.remove("cursor--hide"));
    }

    let raf = 0;
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      const still =
        Math.abs(mouse.tx - mouse.x) < 0.001 &&
        Math.abs(mouse.ty - mouse.y) < 0.001 &&
        Math.abs(cur.tx - cur.x) < 0.3 &&
        Math.abs(cur.ty - cur.y) < 0.3;
      if (still && idle()) {
        raf = 0;
        sleepers.add(start);
        return;
      }
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      tilted.forEach((h) => {
        h.style.setProperty("--mx", mouse.x.toFixed(3));
        h.style.setProperty("--my", mouse.y.toFixed(3));
      });
      if (cursor) {
        cur.x += (cur.tx - cur.x) * 0.22;
        cur.y += (cur.ty - cur.y) * 0.22;
        cursor.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    start();
    cleanups.push(() => cancelAnimationFrame(raf));
  }

  /* ---------- team: dot matrix that spells ACD ---------- */
  doc.querySelectorAll<HTMLCanvasElement>("canvas.matrix").forEach((cv) => {
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    // hand-set letters (9 rows) so ACD reads cleanly at any size
    const GLYPHS = [
      [".####.", "##..##", "##..##", "##..##", "######", "##..##", "##..##", "##..##", "##..##"],
      [".####.", "##..##", "##....", "##....", "##....", "##....", "##....", "##..##", ".####."],
      ["#####.", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "#####."],
    ];
    const WORD_W = 6 * 3 + 2 * 2;
    const WORD_H = 9;
    let gap = 16;
    let cols = 0;
    let rows = 0;
    let mask: boolean[] = [];
    let vals: number[] = [];
    let targets: number[] = [];
    let visible = false;
    const build = () => {
      const r = cv.getBoundingClientRect();
      if (!r.width) return;
      const dpr = Math.min(win.devicePixelRatio || 1, 2);
      cv.width = r.width * dpr;
      cv.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = Math.max(9, Math.min(22, Math.floor(Math.min(r.width / (WORD_W + 4), r.height / (WORD_H + 6)))));
      cols = Math.floor(r.width / gap);
      rows = Math.floor(r.height / gap);
      const x0 = Math.floor((cols - WORD_W) / 2);
      const y0 = Math.floor((rows - WORD_H) / 2);
      mask = new Array(cols * rows).fill(false);
      GLYPHS.forEach((g, li) =>
        g.forEach((line, gy) =>
          [...line].forEach((ch, gx) => {
            const x = x0 + li * 8 + gx;
            const y = y0 + gy;
            if (ch === "#" && x >= 0 && y >= 0 && x < cols && y < rows) mask[y * cols + x] = true;
          })
        )
      );
      vals = new Array(cols * rows).fill(0);
      targets = new Array(cols * rows).fill(0);
    };
    // the word holds for 4s, then scatters briefly and comes back
    let word = false;
    const setPhase = (toWord = !word) => {
      word = toWord;
      targets = mask.map((m) => (word ? (m ? 1 : 0) : Math.random() < 0.05 ? 1 : 0));
    };
    const draw = () => {
      const r = cv.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      const ox = (r.width - cols * gap) / 2;
      const oy = (r.height - rows * gap) / 2;
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          vals[k] += (targets[k] - vals[k]) * 0.08;
          const val = vals[k];
          ctx.fillStyle = val > 0.05 ? `rgba(220, 20, 30, ${0.25 + val * 0.75})` : "rgba(255, 255, 255, 0.16)";
          ctx.beginPath();
          ctx.arc(ox + i * gap + gap / 2, oy + j * gap + gap / 2, gap * 0.13 + val * gap * 0.14, 0, 6.2832);
          ctx.fill();
        }
    };
    build();
    setPhase(true);
    on("resize", () => {
      build();
      setPhase(word);
    });
    let raf = 0;
    let last = -1;
    const loop = (time: number) => {
      if (!visible) {
        raf = 0;
        last = -1;
        return;
      }
      if (last < 0) {
        last = time;
        setPhase(true);
      } else if (time - last > (word ? 4200 : 1500)) {
        last = time;
        setPhase();
      }
      draw();
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduced && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(cv);
    cleanups.push(() => io.disconnect());
    if (reduced) {
      targets = mask.map((m) => (m ? 1 : 0));
      vals = targets.slice();
      return draw();
    }
    cleanups.push(() => cancelAnimationFrame(raf));
  });

  /* ---------- pixel reveal for real photos ---------- */
  const pixelIO = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        pixelIO.unobserve(e.target);
        const box = e.target as HTMLElement;
        const img = box.querySelector("img");
        if (!img || reduced) return box.classList.add("is-sharp");
        const run = () => {
          const w = box.clientWidth;
          const h = box.clientHeight;
          const cv = doc.createElement("canvas");
          cv.className = "pixel__cv";
          cv.width = w;
          cv.height = h;
          box.appendChild(cv);
          const ctx = cv.getContext("2d")!;
          const tmp = doc.createElement("canvas");
          const t = tmp.getContext("2d")!;
          const iw = img.naturalWidth;
          const ih = img.naturalHeight;
          const s = Math.max(w / iw, h / ih);
          const sw = w / s;
          const sh = h / s;
          const sx = (iw - sw) / 2;
          const sy = (ih - sh) / 2;
          // the team photo is already pixel art: it builds up square by square
          if (box.classList.contains("team__photo")) {
            const dpr = Math.min(2, win.devicePixelRatio || 1);
            cv.width = Math.round(w * dpr);
            cv.height = Math.round(h * dpr);
            const cell = Math.max(10, Math.round(cv.width / 90));
            const cols = Math.ceil(cv.width / cell);
            const rows = Math.ceil(cv.height / cell);
            const order: number[] = [];
            for (let k = 0; k < cols * rows; k++) order.push(k);
            // rough top-to-bottom sweep with noise, so it reads as forming, not flickering
            const key = order.map((k) => Math.floor(k / cols) / rows + Math.random() * 0.9);
            order.sort((a, b) => key[a] - key[b]);
            const kx = sw / cv.width;
            const ky = sh / cv.height;
            const frames = 34;
            const per = Math.ceil(order.length / frames);
            let at = 0;
            const tick = () => {
              const end = Math.min(order.length, at + per);
              for (; at < end; at++) {
                const k = order[at];
                const x = (k % cols) * cell;
                const y = Math.floor(k / cols) * cell;
                ctx.drawImage(img, sx + x * kx, sy + y * ky, cell * kx, cell * ky, x, y, cell, cell);
              }
              if (at < order.length) requestAnimationFrame(tick);
              else
                win.setTimeout(() => {
                  box.classList.add("is-sharp");
                  cv.remove();
                }, 120);
            };
            requestAnimationFrame(tick);
            return;
          }
          const blocks = [32, 16, 8, 4];
          let i = 0;
          const step = () => {
            if (i >= blocks.length) {
              box.classList.add("is-sharp");
              cv.remove();
              return;
            }
            const b = blocks[i++];
            tmp.width = Math.max(1, Math.ceil(w / b));
            tmp.height = Math.max(1, Math.ceil(h / b));
            t.drawImage(img, sx, sy, sw, sh, 0, 0, tmp.width, tmp.height);
            ctx.imageSmoothingEnabled = false;
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(tmp, 0, 0, tmp.width, tmp.height, 0, 0, w, h);
            win.setTimeout(step, 70);
          };
          step();
        };
        if (img.complete && img.naturalWidth) run();
        else img.addEventListener("load", run, { once: true });
      }),
    { threshold: 0.15 }
  );
  // start downloading reveal photos well before they scroll in
  const preIO = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        preIO.unobserve(e.target);
        const img = e.target.querySelector("img");
        if (img) img.loading = "eager";
      }),
    { rootMargin: "1200px 0px" }
  );
  doc.querySelectorAll<HTMLElement>("[data-pixel]").forEach((el) => preIO.observe(el));
  cleanups.push(() => preIO.disconnect());
  doc.querySelectorAll<HTMLElement>("[data-pixel]").forEach((el) => pixelIO.observe(el));
  cleanups.push(() => pixelIO.disconnect());

  /* ---------- work grid: masonry without gaps ---------- */
  // The grid has 2px rows. Each card goes, in order, into the column that is
  // shortest so far and spans its own height; whatever space is left at the
  // bottom of a short column becomes a "your brand here" tile.
  doc.querySelectorAll<HTMLElement>(".grid").forEach((grid) => {
    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".pcard"));
    const fills = Array.from(grid.querySelectorAll<HTMLElement>("[data-fill]"));
    let busy = false;
    const fit = () => {
      if (busy) return;
      busy = true;
      const cs = getComputedStyle(grid);
      const gap = parseFloat(cs.getPropertyValue("--gap")) || 24;
      const n = Math.max(1, cs.gridTemplateColumns.split(" ").filter(Boolean).length);
      const h = new Array(n).fill(0);
      cards.forEach((c) => {
        if (c.classList.contains("is-hidden")) return;
        const span = Math.ceil((c.offsetHeight + gap) / 2);
        const col = h.indexOf(Math.min(...h));
        c.style.gridColumn = String(col + 1);
        c.style.gridRow = `${h[col] + 1} / span ${span}`;
        h[col] += span;
      });
      const top = Math.max(...h);
      const short = h
        .map((v, col) => ({ col, rows: top - v }))
        .filter((x) => x.rows * 2 - gap > 100)
        .sort((a, b) => b.rows - a.rows);
      fills.forEach((f, i) => {
        const x = short[i];
        f.classList.toggle("is-on", !!x);
        if (!x) return;
        f.style.gridColumn = String(x.col + 1);
        f.style.gridRow = `${h[x.col] + 1} / span ${x.rows}`;
      });
      // the big "your brand" banner under the grid is not needed when a tile shows it
      grid.parentElement?.classList.toggle("has-fill", short.length > 0);
      busy = false;
    };
    const ro = new ResizeObserver(() => requestAnimationFrame(fit));
    cards.forEach((c) => ro.observe(c));
    ro.observe(grid);
    cleanups.push(() => ro.disconnect());
    fit();
  });

  /* ---------- project filters ---------- */
  doc.querySelectorAll<HTMLElement>(".allwork").forEach((box) => {
    const buttons = Array.from(box.querySelectorAll<HTMLButtonElement>("[data-filter]"));
    const cards = Array.from(box.querySelectorAll<HTMLElement>("[data-cat]"));
    buttons.forEach((b) =>
      b.addEventListener("click", () => {
        const f = b.dataset.filter;
        buttons.forEach((x) => x.classList.toggle("is-active", x === b));
        cards.forEach((c, i) => {
          const show = f === "all" || c.dataset.cat === f;
          c.classList.toggle("is-hidden", !show);
          if (show) {
            c.classList.remove("is-in");
            c.style.setProperty("--d", String(i % 3));
            requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add("is-in")));
          }
        });
      })
    );
  });

  /* ---------- reels: arrow buttons + drag to scroll ---------- */
  doc.querySelectorAll<HTMLElement>(".stories").forEach((sec) => {
    const strip = sec.querySelector<HTMLElement>(".reels");
    if (!strip) return;
    const step = () => (strip.querySelector<HTMLElement>(".reel")?.offsetWidth ?? 280) + 20;
    const rtl = () => getComputedStyle(strip).direction === "rtl";
    sec.querySelectorAll<HTMLButtonElement>("[data-reels]").forEach((b) =>
      b.addEventListener("click", () => {
        const dir = b.dataset.reels === "next" ? 1 : -1;
        strip.scrollBy({ left: dir * step() * (rtl() ? -1 : 1), behavior: reduced ? "auto" : "smooth" });
      })
    );
    let down = false;
    let sx = 0;
    let sl = 0;
    strip.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      sx = e.clientX;
      sl = strip.scrollLeft;
      strip.classList.add("is-drag");
    });
    on("pointermove", (e) => {
      if (down) strip.scrollLeft = sl - (e.clientX - sx);
    });
    on("pointerup", () => {
      down = false;
      strip.classList.remove("is-drag");
    });
  });

  /* ---------- stories viewer (Instagram-style) ---------- */
  doc.querySelectorAll<HTMLElement>("[data-stories]").forEach((viewer) => {
    const section = viewer.closest<HTMLElement>(".stories") ?? viewer;
    const cards = Array.from(viewer.querySelectorAll<HTMLElement>(".scard"));
    const bubbles = Array.from(section.querySelectorAll<HTMLButtonElement>("[data-bubble]"));
    if (!cards.length) return;
    const DUR = 4200;
    let pi = 0;
    let si = 0;
    let elapsed = 0;
    let paused = false;
    let visible = false;
    let downAt = 0;

    const bars = (card: HTMLElement) => Array.from(card.querySelectorAll<HTMLElement>(".scard__bars i"));
    const slides = (card: HTMLElement) => Array.from(card.querySelectorAll<HTMLElement>(".sslide"));
    const paint = (fill: number) => bars(cards[pi]).forEach((b, k) => b.style.setProperty("--f", String(k < si ? 1 : k === si ? fill : 0)));

    const show = (p: number, s: number) => {
      pi = (p + cards.length) % cards.length;
      si = s;
      elapsed = 0;
      cards.forEach((c, k) => {
        c.classList.toggle("is-on", k === pi);
        c.classList.toggle("is-prev", k === (pi - 1 + cards.length) % cards.length);
        c.classList.toggle("is-next", k === (pi + 1) % cards.length);
      });
      slides(cards[pi]).forEach((sl, k) => sl.classList.toggle("is-on", k === si));
      bubbles.forEach((b, k) => {
        b.classList.toggle("is-active", k === pi);
        if (k === pi) b.classList.add("is-seen");
      });
      paint(0);
    };
    const next = () => {
      const n = slides(cards[pi]).length;
      if (si + 1 < n) show(pi, si + 1);
      else show(pi + 1, 0);
    };
    const prev = () => {
      if (si > 0) show(pi, si - 1);
      else show(pi - 1, 0);
    };

    section.querySelectorAll<HTMLButtonElement>("[data-story]").forEach((b) =>
      b.addEventListener("click", () => show(pi + (b.dataset.story === "next" ? 1 : -1), 0))
    );
    bubbles.forEach((b) => b.addEventListener("click", () => show(Number(b.dataset.bubble), 0)));
    cards.forEach((c) => {
      c.addEventListener("pointerdown", () => {
        downAt = performance.now();
        paused = true;
      });
      c.addEventListener("pointerleave", () => (paused = false));
      c.addEventListener("pointerup", (e) => {
        paused = false;
        if (performance.now() - downAt > 260 || !c.classList.contains("is-on")) return;
        const r = c.getBoundingClientRect();
        const left = e.clientX - r.left < r.width / 3;
        const rtl = getComputedStyle(c).direction === "rtl";
        if (left !== rtl) prev();
        else next();
      });
    });

    show(0, 0);
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (!visible) {
        raf = 0;
        return;
      }
      if (!paused && !doc.hidden) {
        elapsed += dt;
        if (elapsed >= DUR) next();
        else paint(elapsed / DUR);
      }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !reduced && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(viewer);
    cleanups.push(() => io.disconnect());
    if (reduced) return;
    cleanups.push(() => cancelAnimationFrame(raf));
  });

  /* ---------- copy buttons ---------- */
  doc.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) => {
    const label = b.textContent;
    b.addEventListener("click", async () => {
      try {
        await win.navigator.clipboard.writeText(b.dataset.copy || "");
        b.textContent = b.dataset.copied || "✓";
        b.classList.add("is-done");
        win.setTimeout(() => {
          b.textContent = label;
          b.classList.remove("is-done");
        }, 1600);
      } catch {
        /* clipboard blocked */
      }
    });
  });

  /* ---------- brief builder -> email (app/api/brief) ---------- */
  doc.querySelectorAll<HTMLFormElement>("form.brief").forEach((form) => {
    const steps = Array.from(form.querySelectorAll<HTMLFieldSetElement>(".bstep"));
    const counter = form.querySelector<HTMLElement>("[data-brief-n]");
    const back = form.querySelector<HTMLButtonElement>('[data-brief="back"]');
    const nextBtn = form.querySelector<HTMLButtonElement>('[data-brief="next"]');
    let i = 0;
    const go = (k: number) => {
      i = clamp(k, 0, steps.length - 1);
      steps.forEach((s, j) => {
        s.classList.toggle("is-on", j === i);
        s.classList.toggle("is-left", j < i);
      });
      form.style.setProperty("--k", String((i + 1) / steps.length));
      if (counter) counter.textContent = String(i + 1);
      form.classList.toggle("is-first", i === 0);
      form.classList.toggle("is-last", i === steps.length - 1);
    };
    form.classList.add("brief--wizard");
    go(0);
    back?.addEventListener("click", () => go(i - 1));
    nextBtn?.addEventListener("click", () => go(i + 1));
    form.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) =>
      r.addEventListener("change", () => win.setTimeout(() => go(i + 1), 320))
    );

    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (i < steps.length - 1) return go(steps.length - 1);
      const missing = Array.from(form.querySelectorAll<HTMLInputElement>("[required]")).filter((el) => !el.value.trim());
      if (missing.length) {
        missing.forEach((el) => {
          el.closest(".field")?.classList.add("is-err");
          el.addEventListener("input", () => el.closest(".field")?.classList.remove("is-err"), { once: true });
        });
        missing[0].focus();
        return;
      }
      if (form.classList.contains("is-sending") || form.classList.contains("is-sent")) return;
      const lines: [string, string][] = [];
      steps.forEach((s) => {
        const key = s.dataset.key;
        if (!key) return;
        const vals = Array.from(s.querySelectorAll<HTMLInputElement>("input:checked")).map((x) => x.value);
        if (vals.length) lines.push([key, vals.join(", ")]);
      });
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(".fields [data-key]").forEach((el) => {
        if (el.value.trim()) lines.push([el.dataset.key || "", el.value.trim()]);
      });
      const val = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? "";
      const send = form.querySelector<HTMLButtonElement>('[data-brief="send"]');
      const label = send?.querySelector("span");
      const idle = label?.textContent ?? "";
      const err = form.querySelector<HTMLElement>(".brief__err");
      if (err) err.hidden = true;
      form.classList.add("is-sending");
      if (label) label.textContent = form.dataset.sending || idle;
      fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines, name: val("name"), phone: val("phone"), website: val("website"), lang: form.dataset.lang }),
      })
        .then((r) => r.json().catch(() => ({})).then((j) => r.ok && j.ok))
        .catch(() => false)
        .then((ok) => {
          form.classList.remove("is-sending");
          if (label) label.textContent = idle;
          if (ok) {
            form.classList.add("is-sent");
            form.style.setProperty("--k", "1");
            form.reset();
          } else if (err) err.hidden = false;
        });
    });
  });

  /* ---------- travelling cursor: one red text cursor for the whole page ---------- */
  // Every section heading ends in a spot (.dock). The cursor blinks there as
  // if the line was just typed; when the heading scrolls away it slips into
  // the side rail as the current-section marker, then leaves it as a dot for
  // the next heading.
  const docks = Array.from(doc.querySelectorAll<HTMLElement>("[data-dock]"));
  if (docks.length && !reduced) {
    const dot = doc.createElement("div");
    dot.className = "trav";
    dot.setAttribute("aria-hidden", "true");
    doc.body.appendChild(dot);
    cleanups.push(() => dot.remove());
    const DOT = 9;
    const pos = { x: 0, y: 0, w: DOT, h: DOT, init: false };
    let onDock: HTMLElement | null = null;
    const smooth = (k: number) => k * k * k * (k * (k * 6 - 15) + 10);
    let raf = 0;
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const vh = win.innerHeight;
      const vw = win.innerWidth;
      const sy = win.scrollY;
      const pts = docks.map((el) => ({ el, r: el.getBoundingClientRect() })).filter((d) => d.r.height > 0);
      if (!pts.length) return;
      // near the bottom the catch line slides down so the footer still gets it
      const maxY = doc.documentElement.scrollHeight - vh;
      const A = vh * 0.58 + vh * 0.4 * clamp((sy - (maxY - vh * 0.6)) / (vh * 0.6));
      let i = 0;
      pts.forEach((d, n) => {
        if (d.r.top + d.r.height / 2 <= A) i = n;
      });
      const a = pts[i];
      const b = pts[i + 1];
      const cx = (r: DOMRect) => r.left + r.width / 2;
      const cy = (r: DOMRect) => r.top + r.height / 2;
      const raw = b ? clamp((vh * 1.02 - cy(b.r)) / (vh * 1.02 - A)) : 0;
      const e = smooth(raw);
      // once its heading scrolls away, the cursor merges into the side rail and
      // becomes the marker of the current section; with no rail (phones) it
      // floats slowly across the screen instead
      const pad = 110;
      const yA = cy(a.r);
      const w = smooth(clamp((pad - yA) / 260));
      const railA = railLinks.find((l) => l.classList.contains("is-active"));
      const rr = railA && railA.offsetParent ? railA.getBoundingClientRect() : null;
      const hx = cx(a.r);
      const hy = clamp(yA, pad, vh - pad);
      const gx = rr ? cx(rr) : vw * (0.5 + 0.3 * Math.sin(sy / 1100));
      const gy = rr ? cy(rr) : vh * (0.45 + 0.1 * Math.sin(sy / 700));
      const gw = rr ? rr.width : DOT;
      const gh = rr ? rr.height : DOT;
      const hw = Math.max(3, a.r.width);
      const hh = a.r.height;
      // between heading and rail it turns into a dot for the trip
      const trip = Math.sin(Math.PI * w);
      const ax = hx + (gx - hx) * w + Math.sin(Math.PI * w) * -40;
      const ay = hy + (gy - hy) * w;
      const aw = (hw + (gw - hw) * w) * (1 - trip) + DOT * trip;
      const ah = (hh + (gh - hh) * w) * (1 - trip) + DOT * trip;
      const bx = b ? cx(b.r) : ax;
      const by = b ? clamp(cy(b.r), pad, vh - pad) : ay;
      const bw = b ? Math.max(3, b.r.width) : aw;
      const bh = b ? b.r.height : ah;
      const dx = bx - ax;
      const dy = by - ay;
      const dist = Math.hypot(dx, dy) || 1;
      const fly = Math.sin(Math.PI * e);
      const arc = fly * Math.min(120, dist * 0.22) * (i % 2 ? 1 : -1);
      const tx = ax + dx * e + (-dy / dist) * arc;
      const ty = ay + dy * e + (dx / dist) * arc;
      const tw = (aw + (bw - aw) * e) * (1 - fly) + DOT * fly;
      const th = (ah + (bh - ah) * e) * (1 - fly) + DOT * fly;
      if (!pos.init) Object.assign(pos, { x: tx, y: ty, w: tw, h: th, init: true });
      const f = 0.2;
      if (
        idle() &&
        Math.abs(tx - pos.x) < 0.2 &&
        Math.abs(ty - pos.y) < 0.2 &&
        Math.abs(tw - pos.w) < 0.2 &&
        Math.abs(th - pos.h) < 0.2
      ) {
        cancelAnimationFrame(raf);
        raf = 0;
        sleepers.add(start);
        return;
      }
      pos.x += (tx - pos.x) * f;
      pos.y += (ty - pos.y) * f;
      pos.w += (tw - pos.w) * f;
      pos.h += (th - pos.h) * f;
      dot.style.width = pos.w.toFixed(1) + "px";
      dot.style.height = pos.h.toFixed(1) + "px";
      dot.style.transform = `translate3d(${(pos.x - pos.w / 2).toFixed(1)}px, ${(pos.y - pos.h / 2).toFixed(1)}px, 0)`;
      const parked = e < 0.03 && w < 0.03 ? a.el : e > 0.97 && b ? b.el : null;
      dot.classList.toggle("trav--parked", !!parked);
      root.classList.toggle("rail-merged", !!rr && e < 0.03 && w > 0.97);
      if (parked !== onDock) {
        onDock?.classList.remove("dock--on");
        parked?.classList.add("dock--on");
        onDock = parked;
      }
    };
    start();
    cleanups.push(() => cancelAnimationFrame(raf));
  }

  /* ---------- CSS loops pause in sections that are off screen ---------- */
  const zoneIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle("is-off", !e.isIntersecting)),
    { rootMargin: "120px 0px" }
  );
  doc.querySelectorAll<HTMLElement>("main section, section, footer").forEach((el) => zoneIO.observe(el));
  cleanups.push(() => zoneIO.disconnect());
  const farZoneIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle("is-far", !e.isIntersecting)),
    { rootMargin: "150% 0px" }
  );
  doc.querySelectorAll<HTMLElement>("main > section, footer").forEach((el) => farZoneIO.observe(el));
  cleanups.push(() => farZoneIO.disconnect());

  /* ---------- video memory: few decoders at once, unload what's far away ---------- */
  // iPhones kill the tab when too many videos hold decoded frames. So only a
  // few play at once, and a video well off screen drops its source (the
  // poster stays) and gets it back when it comes near again.
  const phone = win.matchMedia("(max-width: 900px), (pointer: coarse)").matches;
  const MAX_PLAYING = phone ? 1 : 4;
  // test switch: ?novideo shows posters only (to tell video memory apart from the rest)
  const noVideo = /[?&]novideo\b/.test(win.location.search);
  if (noVideo)
    doc.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
      v.removeAttribute("src");
      v.load();
    });
  const playing: HTMLVideoElement[] = [];
  const play = (vid: HTMLVideoElement) => {
    if (reduced || doc.hidden || noVideo) return;
    const src = vid.dataset.src;
    if (src && !vid.getAttribute("src")) {
      vid.src = src;
      vid.load();
    }
    const at = playing.indexOf(vid);
    if (at >= 0) playing.splice(at, 1);
    playing.push(vid);
    while (playing.length > MAX_PLAYING) {
      const old = playing.shift()!;
      if (phone) unload(old);
      else old.pause();
    }
    vid.play().catch(() => {});
  };
  const stop = (vid: HTMLVideoElement) => {
    vid.pause();
    const at = playing.indexOf(vid);
    if (at >= 0) playing.splice(at, 1);
  };
  const unload = (vid: HTMLVideoElement) => {
    const src = vid.getAttribute("src");
    if (!src || !vid.poster) return;
    stop(vid);
    vid.dataset.src = src;
    vid.removeAttribute("src");
    vid.load();
  };
  const farIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => !e.isIntersecting && unload(e.target as HTMLVideoElement)),
    { rootMargin: phone ? "60% 0px" : "150% 0px" }
  );
  cleanups.push(() => farIO.disconnect());

  /* ---------- looping videos: only play while on screen ---------- */
  const autoVids = Array.from(doc.querySelectorAll<HTMLVideoElement>("video[data-autoplay]"));
  if (autoVids.length) {
    const onScreen = new Set<HTMLVideoElement>();
    const autoIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const vid = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            onScreen.add(vid);
            play(vid);
          } else {
            onScreen.delete(vid);
            stop(vid);
          }
        }),
      { threshold: phone ? 0.6 : 0.25 }
    );
    autoVids.forEach((vid) => {
      autoIO.observe(vid);
      farIO.observe(vid);
    });
    const onVis = () => onScreen.forEach((vid) => (doc.hidden || reduced ? stop(vid) : play(vid)));
    doc.addEventListener("visibilitychange", onVis);
    cleanups.push(() => {
      autoIO.disconnect();
      doc.removeEventListener("visibilitychange", onVis);
    });
  }

  /* ---------- real reels: play while on screen, tap the speaker for sound ---------- */
  const reelVids = Array.from(doc.querySelectorAll<HTMLVideoElement>("[data-reel-video]"));
  if (reelVids.length) {
    const playIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const vid = e.target as HTMLVideoElement;
          if (e.isIntersecting) play(vid);
          else stop(vid);
        }),
      { threshold: 0.6 }
    );
    reelVids.forEach((vid) => {
      playIO.observe(vid);
      farIO.observe(vid);
    });
    cleanups.push(() => playIO.disconnect());
    doc.querySelectorAll<HTMLButtonElement>("[data-reel-sound]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const vid = btn.parentElement?.querySelector("video");
        if (!vid) return;
        const on = vid.muted;
        reelVids.forEach((o) => {
          o.muted = true;
          o.closest(".reel")?.classList.remove("reel--sound");
        });
        vid.muted = !on;
        if (on) {
          vid.closest(".reel")?.classList.add("reel--sound");
          play(vid);
        }
      })
    );
  }

  return () => cleanups.forEach((fn) => fn());
}
