import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { contact, dict, type Lang } from "@/lib/content";
import { bySlug, categories, clients, projects, reels, sampleStatus, type Project } from "@/lib/projects";
import Art from "./Art";
import { ArrowIcon, RestartIcon } from "./Icons";
import Motion from "./Motion";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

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

/* ---------- building blocks ---------- */

function Marquee({ items, red = false }: { items: string[]; red?: boolean }) {
  const row = (
    <div className="marquee__row">
      {items.map((it, i) => (
        <span key={i} className="marquee__item">
          {it}
          <i className="marquee__star" aria-hidden="true">✦</i>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${red ? "marquee--red" : "marquee--dark"}`} aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}

function SectionHead({ num, word, tag, title, accent }: { num: string; word: string; tag: string; title: string; accent: string }) {
  const n = title.split(" ").length;
  return (
    <div className="shead">
      <span className="shead__num" aria-hidden="true">{num}</span>
      <span className="shead__word" aria-hidden="true">{word}</span>
      <div className="shead__text" data-reveal>
        <span className="pill pill--red">{tag}</span>
        <h2 className="h2">
          <Words text={title} /> <em><Words text={accent} from={n} /></em>
        </h2>
      </div>
    </div>
  );
}

function Phone({ p, lang }: { p: Project; lang: Lang }) {
  const feed = projects.filter((x) => x.slug !== p.slug).slice(0, 6);
  const tiles = [p, ...feed, p, ...feed.slice(0, 5)]; // 12 tiles
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone__screen">
        <div className="phone__island" />
        <div className="ig">
          <div className="ig__head">
            <div className="ig__avatar">{p.name.slice(0, 1)}</div>
            <div className="ig__stats">
              <b>—</b><small>posts</small>
              <b>—</b><small>followers</small>
              <b>—</b><small>following</small>
            </div>
          </div>
          <div className="ig__name">{p.name}</div>
          <div className="ig__bio">{p.sector[lang]}</div>
          <div className="ig__btns"><span /><span /></div>
          <div className="ig__feed">
            <div className="ig__grid">
              {[...tiles, ...tiles].map((x, i) => (
                <Art
                  key={i}
                  name={i % 12 === 0 || i % 12 === 7 ? p.name : x.name}
                  media={{ kind: i % 3 === 1 ? "reel" : "post", ratio: "4/5" }}
                  tone={(i + p.tone) % 4}
                  className="art--mini"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrandBoard({ p }: { p: Project }) {
  const pal = p.featured?.palette ?? ["#BF000A", "#FDECEC", "#241F21", "#FFFFFF"];
  return (
    <div className="board" aria-hidden="true">
      <div className="board__logo" lang="en" dir="ltr">
        <span className="board__mark">{p.name.slice(0, 1)}</span>
        <span className="board__word">{p.name.split(" ")[0].toLowerCase()}</span>
      </div>
      <div className="board__pal">
        {pal.map((c) => (
          <span key={c} style={{ background: c }}><i dir="ltr">{c}</i></span>
        ))}
      </div>
      <Art name={p.name} media={{ kind: "post", ratio: "4/5" }} tone={0} className="board__a" />
      <Art name={p.name} media={{ kind: "brand", ratio: "4/5" }} tone={1} className="board__b" />
      <div className="board__card" lang="en" dir="ltr">
        <b>{p.name}</b>
        <small>hello@{p.slug.split("-")[0]}.com</small>
      </div>
    </div>
  );
}

function AdStack({ p }: { p: Project }) {
  const kinds: ("ad" | "reel" | "post")[] = ["post", "reel", "ad"];
  return (
    <div className="adstack" aria-hidden="true">
      {kinds.map((k, i) => (
        <div key={k} className={`adcard adcard--${i}`}>
          <div className="adcard__head" lang="en" dir="ltr">
            <span className="adcard__av">{p.name.slice(0, 1)}</span>
            <div>
              <b>{p.name}</b>
              <small>Sponsored</small>
            </div>
          </div>
          <Art name={p.name} media={{ kind: k, ratio: "4/5" }} tone={(p.tone + i) % 4} />
          <div className="adcard__cta" lang="en" dir="ltr">
            <span>{p.name.toLowerCase().replace(/ /g, "")}.com</span>
            <b>Learn more</b>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- page ---------- */

export default function Site({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const home = lang === "en" ? "/" : "/ar";
  const other = lang === "en" ? "/ar" : "/";
  const links: [string, string][] = [
    ["#about", t.nav.about],
    ["#services", t.nav.services],
    ["#work", t.nav.work],
    ["#reels", t.reels.tag],
    ["#process", t.nav.process],
    ["#contact", t.nav.contact],
  ];
  const dimCount = t.hero.titleDim.split(" ").length;

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <canvas className="dots" aria-hidden="true" />

      <header className="nav">
        <div className="nav__inner container">
          <Link href={home} className="nav__logo" aria-label="ACD | Alt Ctrl Delete">
            <Image src="/brand/acd-mark.png" alt="ACD" width={1080} height={625} priority />
          </Link>
          <nav className="nav__links" aria-label="Main">
            {links.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <div className="nav__actions">
            <Link href={other} className="nav__lang" hrefLang={lang === "en" ? "ar" : "en"}>
              {t.nav.switchLang}
            </Link>
            <a href="#contact" className="btn btn--red btn--sm nav__cta">
              <span>{t.nav.cta}</span>
              <span className="btn__dot"><ArrowIcon /></span>
            </a>
            <button className="nav__burger" aria-label="Menu" aria-expanded="false">
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO: giant word with the 3D shape sitting on top of it */}
        <section className="hero" id="top">
          <div className="hero__glow" aria-hidden="true"><span /><span /><span /></div>
          <div className="container hero__inner">
            <span className="pill hero__kicker">
              <span className="pill__dot" /> {t.hero.kicker} · {contact.city[lang]}
            </span>

            <div className="hero__stage">
              <div className="hero__word" aria-hidden="true" lang="en" dir="ltr">
                <Letters text={t.hero.word} />
                <i className="select__h select__h--tl" />
                <i className="select__h select__h--tr" />
                <i className="select__h select__h--bl" />
                <i className="select__h select__h--br" />
                <span className="hero__badge">restart.psd</span>
              </div>

              <div className="hero__visual">
                <div className="shape" aria-hidden="true"><canvas /></div>
                <div className="hero__tags" aria-hidden="true">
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
                  <a href="#contact" className="btn btn--red">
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
                <RestartIcon className="spin" /> {t.hero.scroll}
              </a>
              <span dir="ltr">ACD — ©{new Date().getFullYear()}</span>
            </div>
          </div>
        </section>

        <Marquee items={t.marquee} />

        <section className="clients" aria-label={t.clients.label}>
          <p className="clients__label">{t.clients.label}</p>
          <div className="clients__strip">
            <div className="clients__track">
              {[...clients, ...clients].map((c, i) => (
                <span key={i} className={`client client--s${c.style}`} lang="en" dir="ltr">
                  {c.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.logo} alt={c.name} />
                  ) : (
                    c.name
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 01 ABOUT */}
        <section className="section" id="about">
          <div className="container">
            <SectionHead num="01" word="ABOUT" tag={t.about.tag} title={t.about.title} accent={t.about.titleAccent} />
            <div className="about">
              <p className="about__body" data-reveal>{t.about.body}</p>
              <div className="stats">
                {t.about.stats.map((s, i) => (
                  <div key={s.label} className="stat" data-reveal style={v({ "--d": i })}>
                    <b dir="ltr" data-count={Number(s.value)} data-pad={s.value.length}>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 02 SERVICES */}
        <section className="section section--tint" id="services">
          <div className="container">
            <SectionHead num="02" word="SERVICES" tag={t.services.tag} title={t.services.title} accent={t.services.titleAccent} />
            <p className="section__intro" data-reveal>{t.services.intro}</p>
            <div className="services">
              {t.services.items.map((s, i) => (
                <article key={s.title} className="service" data-reveal style={v({ "--d": i % 4 })}>
                  <div className="service__top">
                    <span className="service__label">{s.label}</span>
                    <span className="service__idx" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <div className="service__thumbs" aria-hidden="true">
                    {[0, 1, 2].map((k) => {
                      const pr = projects[(i * 3 + k) % projects.length];
                      return (
                        <Art
                          key={k}
                          name={pr.name}
                          media={{ kind: (["post", "reel", "ad", "brand", "photo"] as const)[(i + k) % 5], ratio: "1/1" }}
                          tone={(i + k) % 4}
                          className="art--mini"
                        />
                      );
                    })}
                  </div>
                  <span className="service__arrow"><ArrowIcon /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Marquee items={t.marquee} red />

        {/* 03 WORK */}
        <section className="section" id="work">
          <div className="container">
            <SectionHead num="03" word="WORK" tag={t.work.tag} title={t.work.title} accent={t.work.titleAccent} />
            <p className="section__intro" data-reveal>{t.work.intro}</p>

            {projects.filter((p) => p.featured).map((p, i) => {
              const f = p.featured!;
              return (
                <article key={p.slug} className={`case ${i % 2 ? "case--flip" : ""}`}>
                  <div className="case__copy" data-reveal>
                    <div className="case__status">
                      <span className="pill__dot" /> {(p.sample ? sampleStatus : p.status ?? sampleStatus)[lang]}
                      <span className="case__year" dir="ltr">· {p.year}</span>
                    </div>
                    <h3 className="case__title" lang="en" dir="ltr">
                      <Letters text={p.name} />
                    </h3>
                    <p className="case__sector">({p.sector[lang]})</p>

                    <div className="case__block">
                      <span className="pill pill--red">{t.work.objective}</span>
                      <p>{f.objective[lang]}</p>
                    </div>
                    <div className="case__block">
                      <span className="pill pill--red">{t.work.did}</span>
                      <ul className="chips">
                        {f.did.map((d, k) => <li key={d.en} style={v({ "--d": k })}>{d[lang]}</li>)}
                      </ul>
                    </div>
                    <div className="case__block">
                      <span className="pill pill--red">{t.work.results}</span>
                      {f.results.length ? (
                        <div className="case__results">
                          {f.results.map((r) => (
                            <div key={r.label.en}>
                              <b dir="ltr">{r.value}</b>
                              <span>{r.label[lang]}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="muted">{t.work.resultsSoon}</p>
                      )}
                    </div>
                  </div>

                  <div className="case__visual" data-reveal>
                    <div className={`case__stage case__stage--${f.visual}`}>
                      {f.visual === "phone" && <Phone p={p} lang={lang} />}
                      {f.visual === "brand" && <BrandBoard p={p} />}
                      {f.visual === "ads" && <AdStack p={p} />}
                      {f.platforms.map((pl, k) => (
                        <span key={pl} className={`tag tag--float tag--p${k}`}>{pl}</span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}

            {/* all projects */}
            <div className="allwork">
              <div className="allwork__head" data-reveal>
                <h3 className="h3">
                  <Words text={t.work.allTitle} /> <em><Words text={t.work.allAccent} from={2} /></em>
                </h3>
                <div className="filters" role="toolbar">
                  {categories.map((c, i) => (
                    <button key={c.key} className={`filter ${i === 0 ? "is-active" : ""}`} data-filter={c.key} type="button">
                      {c.label[lang]}
                      <sup dir="ltr">{c.key === "all" ? projects.length : projects.filter((p) => p.category === c.key).length}</sup>
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid">
                {projects.map((p, i) => (
                  <article key={p.slug} className="pcard" data-cat={p.category} data-reveal style={v({ "--d": i % 3 })}>
                    <div className="pcard__media">
                      <Art name={p.name} media={p.cover} tone={p.tone} />
                      <span className="pcard__view">
                        {t.work.view} <ArrowIcon />
                      </span>
                    </div>
                    <div className="pcard__meta">
                      <div>
                        <h4 lang="en" dir="ltr">{p.name}</h4>
                        <p>{p.sector[lang]} · <span dir="ltr">{p.year}</span></p>
                      </div>
                      <span className="pcard__cat">{categories.find((c) => c.key === p.category)!.label[lang]}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <a href="#contact" className="slot" data-reveal>
              <span className="slot__plus" aria-hidden="true">+</span>
              <div>
                <h3>{t.work.slotTitle}</h3>
                <p>{t.work.slotBody}</p>
              </div>
              <span className="btn__dot btn__dot--lg"><ArrowIcon /></span>
            </a>
          </div>
        </section>

        {/* 04 REELS */}
        <section className="section section--tint" id="reels">
          <div className="container">
            <div className="reels__head">
              <SectionHead num="04" word="REELS" tag={t.reels.tag} title={t.reels.title} accent={t.reels.titleAccent} />
              <div className="reels__nav">
                <button type="button" className="rbtn" data-reels="prev" aria-label={t.reels.prev}><ArrowIcon className="flip" /></button>
                <button type="button" className="rbtn" data-reels="next" aria-label={t.reels.next}><ArrowIcon /></button>
              </div>
            </div>
            <p className="section__intro" data-reveal>{t.reels.intro}</p>
          </div>
          <div className="reels" data-reveal>
            {reels.map((r, i) => {
              const p = bySlug(r.project);
              return (
                <article key={i} className="reel" style={v({ "--d": i })}>
                  <Art
                    name={p.name}
                    media={{ kind: "reel", ratio: "9/16", image: r.image, video: r.video, views: r.views }}
                    tone={(p.tone + i) % 4}
                  />
                  <div className="reel__meta">
                    <b>{r.title[lang]}</b>
                    <span lang="en" dir="ltr">{p.name}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 04 PROCESS */}
        <section className="section" id="process">
          <div className="container">
            <SectionHead num="05" word="PROCESS" tag={t.process.tag} title={t.process.title} accent={t.process.titleAccent} />
            <div className="keys">
              {t.process.steps.map((s, i) => (
                <article
                  key={s.key}
                  className={`keystep ${i === t.process.steps.length - 1 ? "keystep--enter" : ""}`}
                  data-reveal
                  style={v({ "--d": i })}
                >
                  <div className="keycap" lang="en"><span>{s.key}</span></div>
                  <span className="keystep__n" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <div className="container contact__grid">
            <div className="contact__copy" data-reveal>
              <span className="pill pill--red">{t.contact.tag}</span>
              <h2 className="h2 h2--xl">
                <Words text={t.contact.title} /> <em><Words text={t.contact.titleAccent} from={t.contact.title.split(" ").length} /></em>
              </h2>
              <p className="lead">{t.contact.body}</p>
              <p className="contact__or">{t.contact.or}</p>
              <ul className="direct">
                <li>
                  <span className="pill pill--red">WhatsApp</span>
                  <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" dir="ltr">{contact.whatsappDisplay}</a>
                </li>
                <li>
                  <span className="pill pill--red">Instagram</span>
                  <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener" dir="ltr">@{contact.instagram}</a>
                </li>
                <li>
                  <span className="pill pill--red">Email</span>
                  <a href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a>
                </li>
              </ul>
            </div>
            <div className="contact__form" data-reveal>
              <form
                className="form"
                data-whatsapp={contact.whatsapp}
                data-fallback={lang === "ar" ? "افتح واتساب وابعت الرسالة ←" : "Open WhatsApp to send →"}
              >
                <label className="field">
                  <span>{t.contact.name}</span>
                  <input name="name" required autoComplete="name" />
                </label>
                <label className="field">
                  <span>{t.contact.phone}</span>
                  <input name="phone" type="tel" required autoComplete="tel" dir="ltr" />
                </label>
                <label className="field">
                  <span>{t.contact.email}</span>
                  <input name="email" type="email" autoComplete="email" dir="ltr" />
                </label>
                <label className="field">
                  <span>{t.contact.message}</span>
                  <textarea name="message" rows={3} />
                </label>
                <button type="submit" className="btn btn--red">
                  <span>{t.contact.send}</span>
                  <span className="btn__dot"><ArrowIcon /></span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Marquee items={t.marquee} />
        <div className="container footer__inner">
          <div className="footer__big" data-reveal aria-hidden="true" lang="en" dir="ltr">
            <Letters text="ALT CTRL DELETE" />
          </div>
          <div className="footer__row">
            <Image src="/brand/acd-logo.png" alt="ACD | Alt Ctrl Delete" width={1454} height={905} className="footer__logo" />
            <p className="footer__tag">{t.footer.tagline}</p>
            <p className="footer__meta">
              <span dir="ltr">{contact.coords}</span>
              <span>© {new Date().getFullYear()} ACD. {t.footer.rights}</span>
            </p>
          </div>
        </div>
      </footer>

      <Motion />
    </>
  );
}
