import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { contact, dict, type Lang } from "@/lib/content";
import { categories, clients, mixedProjects, usedCategories, nameOf, projects, reels, type Project } from "@/lib/projects";
import Art from "./Art";
import Slot from "./Slot";
import { ArrowIcon } from "./Icons";
import Motion from "./Motion";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- text splitting for staggered motion ---------- */

function Words({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((w, i, all) => (
        <Fragment key={i}>
          <span className="wm">
            <span className="w" style={v({ "--i": from + i })}>{w}</span>
          </span>
          {i < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

function Letters({ text }: { text: string }) {
  let n = 0;
  return (
    <>
      {text.split(" ").map((word, wi, all) => (
        <Fragment key={wi}>
          <span className="lw">
            {Array.from(word).map((ch, i) => (
              <span key={i} className="lm">
                <span className="l" style={v({ "--i": n++ })}>{ch}</span>
              </span>
            ))}
          </span>
          {wi < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

// Thin + bold two-part headline, words revealed one by one.
function Head({ thin, bold, as: Tag = "h2", className = "h2", dock }: { thin: string; bold: string; as?: "h2" | "h3"; className?: string; dock?: boolean }) {
  const n = thin.split(" ").length;
  return (
    <Tag className={className} data-reveal>
      <span className="thin"><Words text={thin} /></span> <b><Words text={bold} from={n} /></b>
      {dock ? <Dock /> : null}
    </Tag>
  );
}

// A spot at the end of a heading where the travelling cursor (lib/motion.ts)
// parks and blinks, as if the line was just typed.
function Dock({ className = "" }: { className?: string }) {
  return <span className={`dock ${className}`} data-dock aria-hidden="true" />;
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="label" data-reveal>
      <i aria-hidden="true">[</i> {children} <i aria-hidden="true">]</i>
    </span>
  );
}

/* ---------- intro: a storm of words, then Ctrl + Alt + Del ---------- */

const INTRO = [
  { w: "RESTART", x: 67, y: 3, s: 6.5, r: -5, dx: -2, c: "" },
  { w: "ALT", x: 17, y: 88, s: 2.4, r: -8, dx: -2, c: "" },
  { w: "CTRL", x: 1, y: 30, s: 4.5, r: 8, dx: 3, c: "o" },
  { w: "DELETE", x: 17, y: 43, s: 2.7, r: 0, dx: -3, c: "g" },
  { w: "ENTER", x: 52, y: 30, s: 4.8, r: 8, dx: 2, c: "l" },
  { w: "ACD", x: 69, y: 13, s: 6.5, r: 5, dx: -2, c: "" },
  { w: "REELS", x: 37, y: 70, s: 3.7, r: -8, dx: -3, c: "o" },
  { w: "ADS", x: 87, y: 45, s: 4.8, r: 3, dx: 2, c: "g" },
  { w: "BRANDING", x: 37, y: 16, s: 3.9, r: 8, dx: -3, c: "" },
  { w: "CONTENT", x: 80, y: 19, s: 3.6, r: -5, dx: -3, c: "" },
  { w: "STRATEGY", x: 76, y: 86, s: 3.9, r: 8, dx: 2, c: "o" },
  { w: "REBOOT", x: 3, y: 4, s: 3.2, r: 8, dx: 2, c: "g" },
  { w: "REFRESH", x: 1, y: 70, s: 2.4, r: 0, dx: -2, c: "l" },
  { w: "UNDO", x: 37, y: 29, s: 5.0, r: 8, dx: -3, c: "" },
  { w: "REDO", x: 65, y: 87, s: 3.0, r: -3, dx: 3, c: "o" },
  { w: "ESC", x: 5, y: 43, s: 3.4, r: 3, dx: 3, c: "g" },
  { w: "SHIFT", x: 6, y: 56, s: 2.7, r: 0, dx: -2, c: "" },
  { w: "TAB", x: 47, y: 75, s: 2.7, r: 0, dx: -3, c: "" },
  { w: "SAVE", x: 82, y: 59, s: 4.0, r: 3, dx: -2, c: "o" },
  { w: "RELOAD", x: 37, y: 59, s: 4.1, r: -8, dx: 3, c: "g" },
  { w: "LAUNCH", x: 78, y: 32, s: 4.8, r: 5, dx: 3, c: "l" },
  { w: "GROWTH", x: 67, y: 70, s: 4.1, r: -8, dx: -2, c: "" },
  { w: "SCROLL", x: 14, y: 14, s: 2.7, r: 3, dx: -3, c: "o" },
  { w: "STOP", x: 65, y: 59, s: 3.8, r: 3, dx: -3, c: "g" },
  { w: "VIEWS", x: 48, y: 85, s: 3.3, r: 0, dx: 2, c: "" },
  { w: "REACH", x: 19, y: 30, s: 2.5, r: 8, dx: 3, c: "" },
  { w: "STORY", x: 35, y: 1, s: 2.6, r: 3, dx: 2, c: "o" },
  { w: "UGC", x: 18, y: 3, s: 3.7, r: 0, dx: 2, c: "g" },
  { w: "SHOOT", x: 82, y: 73, s: 2.3, r: 0, dx: -3, c: "l" },
  { w: "EDIT", x: 70, y: 28, s: 3.3, r: -3, dx: 2, c: "" },
  { w: "POST", x: 21, y: 73, s: 4.5, r: 3, dx: -2, c: "o" },
  { w: "BOOST", x: 36, y: 89, s: 4.5, r: 0, dx: -2, c: "g" },
  { w: "RESET", x: 21, y: 60, s: 2.9, r: 8, dx: 2, c: "" },
  { w: "START OVER", x: 4, y: 19, s: 4.0, r: 8, dx: 2, c: "" },
  { w: "NEW", x: 1, y: 88, s: 3.2, r: 3, dx: 2, c: "o" },
  { w: "CLICK", x: 64, y: 1, s: 3.6, r: 3, dx: -2, c: "g" },
  { w: "LIKE", x: 51, y: 5, s: 4.0, r: -8, dx: 3, c: "l" },
  { w: "SHARE", x: 55, y: 58, s: 4.1, r: -5, dx: 3, c: "" },
];

function Intro({ tagline }: { tagline: string }) {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__words">
        {INTRO.map((it, i) => (
          <span
            key={i}
            className={`iw iw--${it.c || "b"}`}
            style={v({ "--x": it.x, "--y": it.y, "--s": it.s, "--r": it.r, "--dx": it.dx, "--i": i })}
          >
            {it.w}
          </span>
        ))}
      </div>
      <div className="intro__keys" lang="en" dir="ltr">
        {["Ctrl", "Alt", "Del"].map((k, i) => (
          <span key={k} className="ikey" style={v({ "--i": i })}>{k}</span>
        ))}
      </div>
      <div className="intro__end">
        <Image src="/brand/acd-logo.png" alt="" width={1454} height={905} priority />
        <p>{tagline}</p>
      </div>
    </div>
  );
}

/* ---------- services ring: the restart arrow, built segment by segment ---------- */

function Ring({ count }: { count: number }) {
  const c = 200;
  const r = 150;
  const pt = (deg: number, rad = r) => {
    const a = (deg * Math.PI) / 180;
    return `${(c + rad * Math.cos(a)).toFixed(2)},${(c + rad * Math.sin(a)).toFixed(2)}`;
  };
  const step = 360 / count;
  const segs = Array.from({ length: count }, (_, i) => {
    const a0 = -90 + i * step + 2.5;
    const a1 = a0 + step - 5 - (i === count - 1 ? 14 : 0);
    return { d: `M${pt(a0)} A${r} ${r} 0 0 1 ${pt(a1)}`, end: a1 };
  });
  const end = segs[count - 1].end;
  return (
    <svg className="ring" viewBox="0 0 400 400" aria-hidden="true">
      <circle className="ring__track" cx={c} cy={c} r={r} />
      {segs.map((s, i) => (
        <path key={i} className="ring__seg" data-i={i} d={s.d} />
      ))}
      <polygon className="ring__head" points={`${pt(end + 12)} ${pt(end, r + 30)} ${pt(end, r - 30)}`} />
    </svg>
  );
}

/* ---------- work collage: one idea, every format ---------- */
const collage: { name: string; kind: { en: string; ar: string }; media: Project["cover"]; main?: boolean }[] = [
  { name: "Rivada", kind: { en: "Ad", ar: "إعلان" }, media: { kind: "ad", ratio: "4/5", image: "/work/design/rivada.jpg" } },
  { name: "MOR Cosmetics", kind: { en: "Post", ar: "منشور" }, media: { kind: "post", ratio: "4/5", image: "/work/design/mor-cosmetics.jpg" } },
  { name: "EGOIR", kind: { en: "Reel", ar: "ريل" }, media: { kind: "reel", ratio: "9/16", video: "/work/egoir-lookbook.mp4", image: "/work/egoir-lookbook.jpg" }, main: true },
  { name: "BGT Auto", kind: { en: "Event", ar: "فعالية" }, media: { kind: "photo", ratio: "4/5", image: "/work/bgt-vw-launch.jpg" } },
  { name: "Super Clean", kind: { en: "Ad", ar: "إعلان" }, media: { kind: "ad", ratio: "4/5", image: "/work/design/super-clean.jpg" } },
];

/* ---------- story card for one project ---------- */

function storySlides(p: Project) {
  return p.featured ? 4 : 2;
}

function StoryCard({ p, i, lang }: { p: Project; i: number; lang: Lang }) {
  const t = dict[lang];
  const f = p.featured;
  const n = storySlides(p);
  const cat = categories.find((c) => c.key === p.category)!.label[lang];
  const nm = nameOf(p, lang);
  return (
    <article className={`scard ${p.sample ? "scard--empty" : ""}`} data-i={i} data-slides={n} aria-label={nm}>
      <div className="scard__bars" aria-hidden="true">
        {Array.from({ length: n }, (_, k) => (
          <span key={k}><i /></span>
        ))}
      </div>
      <div className="scard__head">
        <span className="scard__av" lang="en">{p.name ? p.name.slice(0, 1) : "+"}</span>
        <div>
          <b lang={p.name ? "en" : lang}>{nm}</b>
          {p.sample ? null : <small>{p.status?.[lang] ?? p.sector[lang]}</small>}
        </div>
      </div>
      <div className="scard__slides">
        <div className="sslide sslide--art">
          <Art name={p.name} media={p.cover} tone={p.tone} showRatio={false} />
        </div>
        {f ? (
          <>
            <div className="sslide sslide--text">
              <small>{t.work.objective}</small>
              <p className="sslide__big">{f.objective[lang]}</p>
            </div>
            <div className="sslide sslide--text">
              <small>{t.work.did}</small>
              <ul className="sslide__chips">
                {f.did.map((d) => <li key={d.en}>{d[lang]}</li>)}
              </ul>
            </div>
            <div className="sslide sslide--text">
              <small>{t.work.results}</small>
              {f.results.length ? (
                <div className="sslide__nums">
                  {f.results.map((r) => (
                    <div key={r.label.en}>
                      <b dir="ltr">{r.value}</b>
                      <span>{r.label[lang]}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="sslide__big">{t.work.resultsSoon}</p>
              )}
            </div>
          </>
        ) : (
          <div className="sslide sslide--text">
            <small>{t.stories.category}</small>
            <p className="sslide__big">{cat}</p>
            {p.sample ? null : <p className="sslide__sub">{p.sector[lang]}{p.year ? <> · <span dir="ltr">{p.year}</span></> : null}</p>}
          </div>
        )}
      </div>
      <span className="scard__hint">{t.stories.hint}</span>
    </article>
  );
}

/* ---------- page ---------- */

export default function Site({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const home = lang === "en" ? "/" : "/ar";
  const other = lang === "en" ? "/ar" : "/";
  const dimCount = t.hero.titleDim.split(" ").length;
  const logoClients = clients.filter((c) => !!c.logo);
  // the footer orbit shows only the best-known names, so it stays calm
  const footerClients = clients.slice(0, 10);
  const story = projects.filter((p) => !p.sample && !!p.cover.video);
  const b = t.contact.brief;
  const year = new Date().getFullYear();

  return (
    <>
      <Intro tagline={t.footer.tagline} />
      <div className="progress" aria-hidden="true" />

      {/* ---------- nav ---------- */}
      <header className="nav">
        <div className="nav__inner">
          <Link href={home} className="nav__logo" aria-label="ACD | Alt Ctrl Delete">
            <Image className="nav__logo--light" src="/brand/acd-mark.png" alt="ACD" width={1080} height={625} priority />
            <Image className="nav__logo--dark" src="/brand/acd-mark-on-dark.png" alt="" width={1080} height={625} priority />
          </Link>
          <div className="nav__right">
            <a href="#contact" className="nav__cta">{t.nav.cta}</a>
            <Link href={other} className="nav__lang" hrefLang={lang === "en" ? "ar" : "en"}>{t.nav.switchLang}</Link>
            <button className="nav__menu" type="button" aria-expanded="false" aria-controls="menu" data-menu>
              <span className="nav__menu-text">{t.nav.menu}</span>
              <span className="nav__burger" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
      </header>

      <div className="menu" id="menu" aria-label={t.nav.menu}>
        <nav className="menu__links">
          {t.nav.items.map((it, i) => (
            <a key={it.id} href={`#${it.id}`} style={v({ "--i": i })}>
              <small dir="ltr">{pad(i + 1)}</small>
              <span>{it.label}</span>
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" dir="ltr">{contact.whatsappDisplay}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener">@{contact.instagram}</a>
        </div>
      </div>

      <nav className="rail" aria-label={t.nav.menu}>
        {t.nav.items.map((it) => (
          <a key={it.id} href={`#${it.id}`} data-rail={it.id}>
            <span>{it.label}</span>
          </a>
        ))}
      </nav>

      <a className="wa-float" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener">
        <span>{t.float.whatsapp}</span>
        <b dir="ltr">+20</b>
      </a>

      <main>
        {/* ---------- HERO ---------- */}
        <section className="hero" id="top" data-theme="light">
          <div className="container hero__inner">
            <span className="pill hero__kicker">
              <span className="pill__dot" /> {t.hero.kicker} · {contact.city[lang]}
            </span>

            <div className="hero__stage">
              <div className="hero__word" aria-hidden="true" lang="en" dir="ltr">
                <Letters text={t.hero.word} />
                <Dock className="dock--hero" />
                <i className="select__h select__h--tl" />
                <i className="select__h select__h--tr" />
                <i className="select__h select__h--bl" />
                <i className="select__h select__h--br" />
                <div className="hero__tags" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
                  {t.hero.tags.map((tag, i) => (
                    <span key={tag} className={`htag htag--s${i} htag--v${i % 3}`} style={v({ "--i": i })}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="hero__bottom">
              <h1 className="hero__title">
                <span className="dim"><Words text={t.hero.titleDim} from={4} /></span>{" "}
                <Words text={t.hero.titleBefore.trim()} from={4 + dimCount} />{" "}
                <em><Words text={t.hero.titleAccent} from={5 + dimCount} /></em>
                {t.hero.titleAfter}
              </h1>
              <div className="hero__side">
                <p className="lead">{t.hero.sub}</p>
                <div className="hero__ctas">
                  <a href="#contact" className="btn">
                    <span>{t.hero.primary}</span>
                    <span className="btn__dot"><ArrowIcon /></span>
                  </a>
                  <a href="#work" className="btn btn--ghost">
                    <span>{t.hero.secondary}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="hero__bar">
              <span dir="ltr">{contact.coords}</span>
              <a href="#about" className="hero__scroll">
                {t.hero.scroll}
              </a>
              <span dir="ltr">ACD — ©{year}</span>
            </div>
          </div>
        </section>

        {/* ---------- 01 ABOUT: black circle grows out of the hero ---------- */}
        <section className="about" id="about" data-theme="dark">
          <div className="about__track" data-pin>
            <div className="about__pin">
              <div className="about__circle">
                <Slot id="about-bg" fill className="about__bg" />
                <div className="about__shade" />
                <div className="container about__inner">
                  <span className="label"><i>[</i> {t.about.label} <i>]</i></span>
                  <h2 className="about__q">
                    <span className="thin">{t.about.q}</span> <b>{t.about.qBold}</b>
                    <br />
                    <span className="thin">{t.about.line2}</span>
                    <Dock />
                  </h2>
                  <p className="about__body">{t.about.body}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="container cairo">
            <div className="cairo__head">
              <Label>{t.about.cairoLabel}</Label>
              <Head thin={t.about.cairoTitle} bold={t.about.cairoBold} />
              <p className="lead" data-reveal>{t.about.cairoBody}</p>
            </div>
            <div className="cairo__grid">
              <Slot id="cairo-1" pixel className="cairo__img cairo__img--1" />
              <Slot id="cairo-2" pixel className="cairo__img cairo__img--2" />
              <div className="cairo__item cairo__item--1" data-reveal>
                <h3>{t.about.cairoItems[0].title}</h3>
                <p>{t.about.cairoItems[0].body}</p>
              </div>
              <Slot id="cairo-3" pixel className="cairo__img cairo__img--3" />
              <div className="cairo__item cairo__item--2" data-reveal>
                <h3>{t.about.cairoItems[1].title}</h3>
                <p>{t.about.cairoItems[1].body}</p>
              </div>
              <Slot id="cairo-4" pixel className="cairo__img cairo__img--4" />
            </div>
            <Head thin={t.about.closeThin} bold={t.about.closeBold} className="h2 cairo__close" />
          </div>
        </section>

        {/* ---------- 02 METHOD: Alt / Ctrl / Delete / Enter ---------- */}
        <section className="method" id="method" data-theme="dark">
          <div className="method__track" data-pin data-steps={t.method.steps.length}>
            <div className="method__pin">
              <div className="container method__inner">
                <div className="method__head">
                  <span className="label"><i>[</i> {t.method.label} <i>]</i></span>
                  <h2 className="h2"><span className="thin">{t.method.title}</span> <b>{t.method.titleBold}</b><Dock /></h2>
                </div>
                <div className="method__keys" lang="en" dir="ltr">
                  {t.method.steps.map((s, i) => (
                    <div key={s.key} className={`mkey ${s.key === "Enter" ? "mkey--enter" : ""}`} data-i={i}>
                      <span className="mkey__cap">{s.key}</span>
                      <sup>{pad(i + 1)}</sup>
                    </div>
                  ))}
                </div>
                <svg className="method__line" aria-hidden="true"><path /><circle r="4" /></svg>
                <div className="method__panels">
                  {t.method.steps.map((s, i) => (
                    <article key={s.key} className="mpanel" data-i={i}>
                      <h3>{s.title}</h3>
                      <small>{s.sub}</small>
                      <b>{s.lead}</b>
                      <p>{s.body}</p>
                      <span className="mpanel__note">{s.note}</span>
                    </article>
                  ))}
                </div>
                <p className="method__finale" lang="en" dir="ltr">
                  <span>{t.method.finale}</span> <b>{t.method.finaleBold}</b>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 03 SERVICES: list + restart ring ---------- */}
        <section className="services" id="services" data-theme="light">
          <div className="services__track" data-pin data-steps={t.services.items.length}>
            <div className="services__pin">
              <div className="container services__inner">
                <div className="services__list">
                  <span className="label"><i>[</i> {t.services.label} <i>]</i></span>
                  <h2 className="h2"><span className="thin">{t.services.title}</span> <b>{t.services.titleBold}</b><Dock /></h2>
                  <ol className="slist">
                    {t.services.items.map((s, i) => (
                      <li key={s.title} className="srow" data-i={i}>
                        <span className="srow__dash" aria-hidden="true" />
                        <div className="srow__text">
                          <h3>{s.title}</h3>
                          <small>{s.sub}</small>
                          <p>{s.body}</p>
                        </div>
                        <ArrowIcon className="srow__arrow" />
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="services__ring" aria-hidden="true">
                  <Ring count={t.services.items.length} />
                  <div className="ring__center">
                    <span className="ring__n" dir="ltr"><b data-ring-n>01</b><small>/{pad(t.services.items.length)}</small></span>
                    <span className="ring__name" data-ring-name>{t.services.items[0].title}</span>
                  </div>
                  <div hidden data-ring-names={JSON.stringify(t.services.items.map((s) => s.title))} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 04 WORK: one idea, every format ---------- */}
        <section className="work" id="work" data-theme="light">
          <div className="work__track" data-pin>
            <div className="work__pin">
              <div className="container work__head">
                <span className="label"><i>[</i> {t.work.label} <i>]</i></span>
                <h2 className="h2"><span className="thin">{t.work.title}</span> <b>{t.work.titleBold}</b><Dock /></h2>
                <p>{t.work.body}</p>
              </div>
              <div className="collage" aria-hidden="true">
                {collage.map((c, i) => (
                  <figure key={c.name} className={`cp cp--${c.main ? "main" : i + 1}`}>
                    <Art name={c.name} media={c.media} tone={0} showRatio={false} />
                    <figcaption><b>{c.kind[lang]}</b> <span lang="en" dir="ltr">{c.name}</span></figcaption>
                  </figure>
                ))}
              </div>
              <div className="container work__caption">
                <div>
                  <b>{t.work.collageTitle}</b>
                  <span lang="en" dir="ltr">{collage.map((c) => c.name).join(" · ")}</span>
                </div>
                <a href="#stories" className="link">{t.work.seeStories} <ArrowIcon /></a>
              </div>
            </div>
          </div>

          <div className="container allwork">
            <div className="allwork__head">
              <Head thin={t.work.allTitle} bold={t.work.allBold} as="h3" className="h3" />
              <div className="filters" role="toolbar">
                {usedCategories.map((c, i) => (
                  <button key={c.key} className={`filter ${i === 0 ? "is-active" : ""}`} data-filter={c.key} type="button">
                    {c.label[lang]}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid">
              {mixedProjects.map((p, i) => (
                <article key={p.slug} className={`pcard ${p.sample ? "pcard--empty" : ""}`} data-cat={p.category} data-reveal style={v({ "--d": i % 3 })}>
                  <div className="pcard__media">
                    <Art name={p.name} media={p.cover} tone={p.tone} />
                    <span className="pcard__view">{t.work.view} <ArrowIcon /></span>
                  </div>
                  <div className="pcard__meta">
                    <div>
                      <h4 lang={p.name ? "en" : lang}>{nameOf(p, lang)}</h4>
                      {p.sample ? null : <p>{p.sector[lang]}{p.year ? <> · <span dir="ltr">{p.year}</span></> : null}</p>}
                    </div>
                    <span className="pcard__cat">{categories.find((c) => c.key === p.category)!.label[lang]}</span>
                  </div>
                </article>
              ))}
              {[0, 1].map((k) => (
                <a key={k} href="#contact" className="pfill" data-fill aria-label={t.work.yourTitle}>
                  <span className="pfill__plus" aria-hidden="true">+</span>
                  <b>{t.work.yourTitle}</b>
                </a>
              ))}
            </div>
            <a href="#contact" className="yourbrand" data-reveal>
              <span className="yourbrand__plus" aria-hidden="true">+</span>
              <div>
                <h3>{t.work.yourTitle}</h3>
                <p>{t.work.yourBody}</p>
              </div>
              <span className="btn__dot btn__dot--lg"><ArrowIcon /></span>
            </a>
          </div>
        </section>

        {/* ---------- 05 STORIES ---------- */}
        <section className="stories" id="stories" data-theme="dark">
          <div className="container stories__top">
            <div>
              <Label>{t.stories.label}</Label>
              <Head thin={t.stories.title} bold={t.stories.titleBold} dock />
              <p className="lead" data-reveal>{t.stories.body}</p>
            </div>
            <div className="stories__img" data-parallax>
              <Slot id="studio" />
            </div>
          </div>

          <div className="container">
            <div className="sviewer" data-stories>
              <button type="button" className="rbtn" data-story="prev" aria-label={t.stories.prev}><ArrowIcon className="flip" /></button>
              <div className="sviewer__stage">
                {story.map((p, i) => <StoryCard key={p.slug} p={p} i={i} lang={lang} />)}
              </div>
              <button type="button" className="rbtn" data-story="next" aria-label={t.stories.next}><ArrowIcon /></button>
            </div>
            <div className="bubbles">
              {story.map((p, i) => (
                <button key={p.slug} type="button" className="bubble" data-bubble={i}>
                  <span className="bubble__ring">{p.logo ? (
                    <span className="bubble__in bubble__in--logo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.logo} alt="" loading="lazy" />
                    </span>
                  ) : (
                    <span className={`bubble__in bubble__in--t${p.tone}`} lang="en">{p.name ? p.name.slice(0, 1) : "+"}</span>
                  )}</span>
                  <small lang={p.name ? "en" : lang}>{nameOf(p, lang)}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="container reels__head" id="reels">
            <Head thin={t.reels.title} bold={t.reels.titleBold} as="h3" className="h3" />
            <div className="reels__nav">
              <button type="button" className="rbtn" data-reels="prev" aria-label={t.reels.prev}><ArrowIcon className="flip" /></button>
              <button type="button" className="rbtn" data-reels="next" aria-label={t.reels.next}><ArrowIcon /></button>
            </div>
          </div>
          <div className="reels" data-reveal>
            {reels.map((r, i) => (
              <article key={r.video} className="reel reel--real" style={v({ "--d": i })}>
                <div className="art art--reel reel__video" style={{ aspectRatio: "9/16" }}>
                  <video className="art__media" src={r.video} poster={r.image} muted loop playsInline preload="none" data-reel-video />
                  <button type="button" className="reel__sound" data-reel-sound aria-label="Sound">
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path className="reel__wave" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                  </button>
                </div>
                <div className="reel__meta">
                  <b>{r.title[lang]}</b>
                  <span lang="en" dir="ltr">{r.client}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- 06 RESULTS ---------- */}
        <section className="results" id="results" data-theme="light">
          <div className="container">
            <div className="results__head">
              <Label>{t.results.label}</Label>
              <Head thin={t.results.title} bold={t.results.titleBold} dock />
              <p className="lead" data-reveal>{t.results.body}</p>
            </div>

            <div className="stats">
              {t.results.stats.map((s, i) => (
                <div key={s.label} className="stat" data-reveal style={v({ "--d": i })}>
                  <b data-count={s.value} data-pad={s.value.length} dir="ltr">{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="clients" aria-label={t.results.clients}>
            <p className="clients__label">{t.results.clients}</p>
            <div className="clients__strip">
              <div className="clients__track">
                {[...logoClients, ...logoClients].map((c, i) => (
                  <span key={i} className={`client client--s${c.style}`} lang="en" dir="ltr">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.logo} alt={i < logoClients.length ? c.name : ""} loading="lazy" style={v({ "--h": c.h ?? 40 })} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 07 TEAM ---------- */}
        <section className="team" id="team" data-theme="dark">
          <div className="container team__grid">
            <div>
              <Label>{t.team.label}</Label>
              <Head thin={t.team.title} bold={t.team.titleBold} dock />
              <p className="lead" data-reveal>{t.team.body}</p>
              <div className="team__groups">
                {t.team.groups.map((g, i) => (
                  <div key={g.title} data-reveal style={v({ "--d": i })}>
                    <h4>{g.title}</h4>
                    <p>{g.roles}</p>
                  </div>
                ))}
              </div>
              <a href="#contact" className="link" data-reveal>{t.team.join} <ArrowIcon /></a>
              <p className="muted">{t.team.joinBody}</p>
            </div>
            <canvas className="matrix" aria-hidden="true" />
          </div>
          <div className="container">
            <Slot id="team" className="team__photo" pixel />
          </div>
        </section>

        {/* ---------- 08 CONTACT + brief builder ---------- */}
        <section className="contact" id="contact" data-theme="light">
          <div className="container contact__grid">
            <div className="contact__copy">
              <Label>{t.contact.label}</Label>
              <Head thin={t.contact.title} bold={t.contact.titleBold} dock />
              <p className="lead" data-reveal>{t.contact.body}</p>
              <ol className="csteps">
                {t.contact.steps.map((s, i) => (
                  <li key={s.title} data-reveal style={v({ "--d": i })}>
                    <small dir="ltr">{pad(i + 1)}</small>
                    <div>
                      <b>{s.title}</b>
                      <p>{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="contact__or">{t.contact.or}</p>
              <ul className="direct">
                <li>
                  <small>WhatsApp</small>
                  <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" dir="ltr">{contact.whatsappDisplay}</a>
                  <button type="button" className="copy" data-copy={contact.whatsappDisplay} data-copied={t.contact.copied}>{t.contact.copy}</button>
                </li>
                <li>
                  <small>Email</small>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <button type="button" className="copy" data-copy={contact.email} data-copied={t.contact.copied}>{t.contact.copy}</button>
                </li>
                <li>
                  <small>Instagram</small>
                  <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener">@{contact.instagram}</a>
                </li>
              </ul>
            </div>

            <form className="brief" data-whatsapp={contact.whatsapp} data-hello={b.hello} data-lang={lang} data-sending={b.sending} data-error={b.error} noValidate>
              <div className="brief__top">
                <small>{b.title}</small>
                <span className="brief__count" dir="ltr"><b data-brief-n>1</b> / 5</span>
              </div>
              <div className="brief__bar"><i /></div>

              <fieldset className="bstep" data-key={b.keys.goal}>
                <legend>{b.q.goal}</legend>
                <div className="opts">
                  {b.goals.map((g) => (
                    <label key={g} className="opt"><input type="radio" name="goal" value={g} /><span>{g}</span></label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="bstep" data-key={b.keys.needs}>
                <legend>{b.q.needs}</legend>
                <div className="opts">
                  {b.needs.map((g) => (
                    <label key={g} className="opt"><input type="checkbox" name="needs" value={g} /><span>{g}</span></label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="bstep" data-key={b.keys.where}>
                <legend>{b.q.where}</legend>
                <div className="opts">
                  {b.where.map((g) => (
                    <label key={g} className="opt"><input type="checkbox" name="where" value={g} /><span>{g}</span></label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="bstep" data-key={b.keys.budget}>
                <legend>{b.q.budget}</legend>
                <div className="opts">
                  {b.budgets.map((g) => (
                    <label key={g} className="opt"><input type="radio" name="budget" value={g} /><span dir="auto">{g}</span></label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="bstep bstep--you">
                <legend>{b.q.you}</legend>
                <div className="fields">
                  <label className="field"><span>{b.name}</span><input name="name" autoComplete="name" data-key={b.keys.name} required /></label>
                  <label className="field"><span>{b.phone}</span><input name="phone" type="tel" autoComplete="tel" dir="ltr" data-key={b.keys.phone} required /></label>
                  <label className="field field--wide"><span>{b.brand}</span><input name="brand" data-key={b.keys.brand} /></label>
                  <label className="field field--wide"><span>{b.notes}</span><textarea name="notes" rows={3} data-key={b.keys.notes} /></label>
                  <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                </div>
              </fieldset>
              <div className="brief__done" role="status" aria-live="polite">
                <span className="brief__tick" aria-hidden="true" />
                <h3>{b.doneTitle}</h3>
                <p>{b.doneBody}</p>
              </div>
              <p className="brief__err" role="alert" hidden>{b.error} <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" dir="ltr">WhatsApp</a></p>

              <div className="brief__nav">
                <button type="button" className="btn btn--ghost btn--sm" data-brief="back">{b.back}</button>
                <button type="button" className="btn btn--sm" data-brief="next">
                  <span>{b.next}</span>
                  <span className="btn__dot"><ArrowIcon /></span>
                </button>
                <button type="submit" className="btn btn--sm btn--red" data-brief="send">
                  <span>{b.send}</span>
                  <span className="btn__dot"><ArrowIcon /></span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* ---------- footer: the logo with client names orbiting it ---------- */}
      <footer className="footer" data-theme="dark">
        <div className="footer__cloud" data-mouse>
          {footerClients.map((c, i) => {
            const a = (i / footerClients.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <span
                key={c.name}
                className={`fcl client--s${c.style}`}
                lang="en"
                dir="ltr"
                style={v({ "--x": `${(50 + Math.cos(a) * 40).toFixed(1)}%`, "--y": `${(50 + Math.sin(a) * 38).toFixed(1)}%`, "--z": (i % 3) + 1 })}
              >
                {c.name}
              </span>
            );
          })}
          <div className="footer__center">
            <Image src="/brand/acd-logo-on-dark.png" alt="ACD | Alt Ctrl Delete" width={1454} height={905} className="footer__logo" />
            <p>{t.footer.tagline}<Dock /></p>
          </div>
        </div>
        <div className="container footer__row">
          <p><b>{t.footer.line}</b> · {contact.city[lang]}</p>
          <nav className="footer__social" aria-label={t.footer.follow}>
            <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener">Instagram</a>
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener">WhatsApp</a>
            <a href={`mailto:${contact.email}`}>Email</a>
          </nav>
          <p className="footer__meta">
            <span dir="ltr">{contact.coords}</span>
            <span>© {year} ACD. {t.footer.rights}</span>
          </p>
        </div>
      </footer>

      <Motion />
    </>
  );
}
