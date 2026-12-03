// All interactive behaviour and motion for the site, written as plain DOM
// code so the same file powers the Next.js site and the single-file preview.

import { initShape } from "./shape";

export function initSite(doc: Document = document): () => void {
  const win = doc.defaultView!;
  const root = doc.documentElement;
  const reduced = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = win.matchMedia("(pointer: fine)").matches;
  const cleanups: (() => void)[] = [];
  const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
    win.addEventListener(t, fn, opts);
    cleanups.push(() => win.removeEventListener(t, fn));
  };

  /* ---------- nav ---------- */
  doc.querySelectorAll<HTMLElement>(".nav").forEach((nav) => {
    const burger = nav.querySelector<HTMLButtonElement>(".nav__burger");
    burger?.addEventListener("click", () => {
      const open = nav.classList.toggle("nav--open");
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll(".nav__links a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("nav--open"))
    );
  });

  /* ---------- reveal on scroll ---------- */
  const reveals = doc.querySelectorAll<HTMLElement>("[data-reveal]");
  if (reduced) reveals.forEach((el) => el.classList.add("is-in"));
  else {
    const revealIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            revealIO.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    reveals.forEach((el) => revealIO.observe(el));
    cleanups.push(() => revealIO.disconnect());
  }

  /* ---------- number count-up ---------- */
  const counters = doc.querySelectorAll<HTMLElement>("[data-count]");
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
        const dur = 1400;
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / dur);
          el.textContent = fmt(to * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    { threshold: 0.6 }
  );
  counters.forEach((el) => countIO.observe(el));
  cleanups.push(() => countIO.disconnect());

  /* ---------- scroll: progress bar, nav state, parallax, marquee speed ---------- */
  const navs = doc.querySelectorAll<HTMLElement>(".nav");
  const sections = Array.from(doc.querySelectorAll<HTMLElement>(".section, .hero"));
  const tracks = Array.from(doc.querySelectorAll<HTMLElement>(".marquee__track"));
  let lastY = win.scrollY;
  let velocity = 0;
  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = win.scrollY;
      const max = Math.max(1, doc.documentElement.scrollHeight - win.innerHeight);
      root.style.setProperty("--sy", String(y));
      root.style.setProperty("--progress", String(Math.min(1, y / max)));
      navs.forEach((n) => n.classList.toggle("nav--scrolled", y > 12));
      if (!reduced) {
        const vh = win.innerHeight;
        sections.forEach((s) => {
          const r = s.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          // -1 when the section enters from below, 1 when it leaves at the top
          const p = (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2);
          s.style.setProperty("--p", p.toFixed(4));
        });
        velocity = y - lastY;
      }
      lastY = y;
    });
  };
  on("scroll", onScroll, { passive: true });
  onScroll();

  // marquees speed up with scroll and follow its direction
  if (!reduced && tracks.length) {
    let raf = 0;
    let speed = 1;
    let dir = 1;
    const loop = () => {
      if (Math.abs(velocity) > 0.5) dir = velocity > 0 ? 1 : -1;
      const target = dir * (1 + Math.min(6, Math.abs(velocity) * 0.18));
      speed += (target - speed) * 0.08;
      velocity *= 0.9;
      tracks.forEach((t) => t.getAnimations().forEach((a) => (a.playbackRate = speed)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(raf));
  }

  /* ---------- pointer: ribbon light, hero tilt, custom cursor ---------- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const heroes = Array.from(doc.querySelectorAll<HTMLElement>(".hero"));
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
      const hot = "a, button, input, textarea, .service, .keystep, .slot, .pcard, .reel";
      doc.addEventListener("pointerover", (e) => {
        const t = e.target as Element;
        cursor?.classList.toggle("cursor--hot", !!t.closest?.(hot));
        cursor?.classList.toggle("cursor--text", !!t.closest?.("input, textarea"));
      });
      doc.addEventListener("pointerleave", () => cursor?.classList.add("cursor--hide"));
      doc.addEventListener("pointerenter", () => cursor?.classList.remove("cursor--hide"));
    }

    let raf = 0;
    const loop = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      heroes.forEach((h) => {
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
    raf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(raf));
  }

  /* ---------- WebGL shapes ---------- */
  doc.querySelectorAll<HTMLElement>(".shape").forEach((w) => cleanups.push(initShape(w, mouse, reduced)));

  /* ---------- background: dot field that lights up around the pointer ---------- */
  doc.querySelectorAll<HTMLCanvasElement>("canvas.dots").forEach((cv) => {
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let W = 0;
    let H = 0;
    let dpr = 1;
    const gap = fine ? 26 : 22;
    const resize = () => {
      dpr = Math.min(win.devicePixelRatio || 1, 2);
      W = win.innerWidth;
      H = win.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.width = W + "px";
      cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const R = 170;
    const draw = (time: number) => {
      if (!cv.getClientRects().length) return;
      ctx.clearRect(0, 0, W, H);
      const off = (win.scrollY * 0.15) % gap;
      const mx = cur.x;
      const my = cur.y;
      for (let y = -off; y < H + gap; y += gap) {
        for (let x = gap / 2; x < W; x += gap) {
          const dx = x - mx;
          const dy = y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const k = Math.max(0, 1 - dist / R);
          // a slow diagonal wave keeps the field alive without a mouse
          const wave = 0.5 + 0.5 * Math.sin(x * 0.012 + y * 0.008 - time * 0.0011);
          const r = 0.9 + wave * 0.35 + k * 2.2;
          const push = k * 7;
          const px = x + (dist ? (dx / dist) * push : 0);
          const py = y + (dist ? (dy / dist) * push : 0);
          if (k > 0.02) ctx.fillStyle = `rgba(191, 0, 10, ${0.18 + k * 0.62})`;
          else ctx.fillStyle = `rgba(36, 31, 33, ${0.07 + wave * 0.06})`;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, 6.2832);
          ctx.fill();
        }
      }
    };
    resize();
    on("resize", resize);
    if (reduced) return draw(0);
    let raf = 0;
    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(raf));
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
  doc.querySelectorAll<HTMLElement>("#reels, [id^='reels']").forEach((sec) => {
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
    win.addEventListener("pointermove", (e) => {
      if (down) strip.scrollLeft = sl - (e.clientX - sx);
    });
    win.addEventListener("pointerup", () => {
      down = false;
      strip.classList.remove("is-drag");
    });
  });

  /* ---------- process keys press themselves in order ---------- */
  doc.querySelectorAll<HTMLElement>(".keys").forEach((keys) => {
    const steps = Array.from(keys.querySelectorAll<HTMLElement>(".keystep"));
    if (!steps.length || reduced) return;
    let i = -1;
    let timer = 0;
    const next = () => {
      steps.forEach((s) => s.classList.remove("is-pressed"));
      i = (i + 1) % (steps.length + 1);
      if (i < steps.length) steps[i].classList.add("is-pressed");
      timer = win.setTimeout(next, i === steps.length - 1 ? 1300 : i === steps.length ? 900 : 650);
    };
    const keysIO = new IntersectionObserver(([e]) => {
      win.clearTimeout(timer);
      if (e.isIntersecting) next();
      else steps.forEach((s) => s.classList.remove("is-pressed"));
    }, { threshold: 0.4 });
    keysIO.observe(keys);
    cleanups.push(() => {
      keysIO.disconnect();
      win.clearTimeout(timer);
    });
  });

  /* ---------- contact form -> WhatsApp ---------- */
  doc.querySelectorAll<HTMLFormElement>("form[data-whatsapp]").forEach((form) => {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const f = new FormData(form);
      const label = (n: string) => form.querySelector(`[name="${n}"]`)?.closest("label")?.querySelector("span")?.textContent ?? n;
      const text = [
        `${label("name")}: ${f.get("name") ?? ""}`,
        `${label("phone")}: ${f.get("phone") ?? ""}`,
        `${label("email")}: ${f.get("email") ?? ""}`,
        "",
        String(f.get("message") ?? ""),
      ].join("\n");
      const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text)}`;
      let opened: Window | null = null;
      try {
        opened = win.open(url, "_blank");
        if (opened) opened.opener = null;
      } catch {
        opened = null;
      }
      if (!opened) {
        let link = form.querySelector<HTMLAnchorElement>(".wa-link");
        if (!link) {
          link = doc.createElement("a");
          link.className = "wa-link";
          link.target = "_blank";
          link.rel = "noopener";
          form.appendChild(link);
        }
        link.href = url;
        link.textContent = form.dataset.fallback || "Open WhatsApp →";
      }
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
