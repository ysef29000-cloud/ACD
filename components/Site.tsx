import Image from "next/image";
import { contact, dict, type CaseStudy, type Lang } from "@/lib/content";
import ContactForm from "./ContactForm";
import { ArrowIcon, RestartIcon } from "./Icons";
import Nav from "./Nav";
import Reveal from "./Reveal";
import RibbonVisual from "./RibbonVisual";

/* ---------- small building blocks ---------- */

function Marquee({ items, dark = true }: { items: string[]; dark?: boolean }) {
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
    <div className={`marquee ${dark ? "marquee--dark" : "marquee--red"}`} aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}

function SectionHead({
  num,
  word,
  tag,
  title,
  accent,
}: {
  num: string;
  word: string;
  tag: string;
  title: string;
  accent: string;
}) {
  return (
    <div className="shead">
      <span className="shead__num" aria-hidden="true">{num}</span>
      <span className="shead__word" aria-hidden="true">{word}</span>
      <div className="shead__text" data-reveal>
        <span className="pill pill--red">{tag}</span>
        <h2 className="h2">
          {title} <em>{accent}</em>
        </h2>
      </div>
    </div>
  );
}

function Phone({ c }: { c: CaseStudy }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone__screen">
        <div className="phone__island" />
        <div className="ig">
          <div className="ig__head">
            <div className="ig__avatar">{c.client.slice(0, 1)}</div>
            <div className="ig__stats">
              <b>—</b><small>posts</small>
              <b>—</b><small>followers</small>
              <b>—</b><small>following</small>
            </div>
          </div>
          <div className="ig__name">{c.client}</div>
          <div className="ig__btns"><span /><span /></div>
          <div className="ig__grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className={`ig__tile ig__tile--${i % 4}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function Site({ lang }: { lang: Lang }) {
  const t = dict[lang];

  return (
    <>
      <Nav lang={lang} labels={t.nav} />
      <Reveal />

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          <div className="container hero__grid">
            <div className="hero__copy">
              <span className="pill" data-reveal>
                <span className="pill__dot" /> {t.hero.kicker} · {contact.city[lang]}
              </span>
              <h1 className="h1" data-reveal>
                <span className="h1__line">{t.hero.line1}</span>
                <span className="h1__line">
                  {t.hero.line2Before}
                  <span className="select" lang="en">
                    <span className="select__word">{t.hero.line2Word}</span>
                    <i className="select__h select__h--tl" />
                    <i className="select__h select__h--tr" />
                    <i className="select__h select__h--bl" />
                    <i className="select__h select__h--br" />
                    <i className="select__h select__h--tm" />
                    <i className="select__h select__h--bm" />
                  </span>
                  {t.hero.line2After}
                </span>
              </h1>
              <p className="lead" data-reveal>{t.hero.sub}</p>
              <div className="hero__ctas" data-reveal>
                <a href="#contact" className="btn btn--red">
                  <span>{t.hero.primary}</span>
                  <span className="btn__dot"><ArrowIcon /></span>
                </a>
                <a href="#work" className="btn btn--ghost">
                  <span>{t.hero.secondary}</span>
                </a>
              </div>
            </div>
            <div className="hero__visual">
              <RibbonVisual />
              <span className="tag tag--float tag--a">Reels</span>
              <span className="tag tag--float tag--b">Paid Ads</span>
              <span className="tag tag--float tag--c">Branding</span>
            </div>
          </div>
          <div className="container">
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

        {/* 01 ABOUT */}
        <section className="section" id="about">
          <div className="container">
            <SectionHead num="01" word="ABOUT" tag={t.about.tag} title={t.about.title} accent={t.about.titleAccent} />
            <div className="about">
              <p className="about__body" data-reveal>{t.about.body}</p>
              <div className="stats">
                {t.about.stats.map((s) => (
                  <div key={s.label} className="stat" data-reveal>
                    <b dir="ltr">{s.value}</b>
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
                <article key={s.title} className="service" data-reveal>
                  <div className="service__top">
                    <span className="service__label">{s.label}</span>
                    <span className="service__idx" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="service__arrow"><ArrowIcon /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Marquee items={t.marquee} dark={false} />

        {/* 03 WORK */}
        <section className="section" id="work">
          <div className="container">
            <SectionHead num="03" word="WORK" tag={t.work.tag} title={t.work.title} accent={t.work.titleAccent} />
            <p className="section__intro" data-reveal>{t.work.intro}</p>

            {t.work.cases.map((c, i) => (
              <article key={c.slug} className={`case ${i % 2 ? "case--flip" : ""}`}>
                <div className="case__copy" data-reveal>
                  <div className="case__status">
                    <span className="pill__dot pill__dot--live" /> {c.status}
                  </div>
                  <h3 className="case__title" lang="en">{c.client}</h3>
                  <p className="case__sector">({c.sector})</p>

                  <div className="case__block">
                    <span className="pill pill--red">{t.work.objective}</span>
                    <p>{c.objective}</p>
                  </div>
                  <div className="case__block">
                    <span className="pill pill--red">{t.work.did}</span>
                    <ul className="chips">
                      {c.did.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                  </div>
                  <div className="case__block">
                    <span className="pill pill--red">{t.work.results}</span>
                    {c.results.length ? (
                      <div className="case__results">
                        {c.results.map((r) => (
                          <div key={r.label}><b dir="ltr">{r.value}</b><span>{r.label}</span></div>
                        ))}
                      </div>
                    ) : (
                      <p className="muted">{t.work.resultsSoon}</p>
                    )}
                  </div>
                </div>

                <div className="case__visual" data-reveal>
                  <div className="case__stage">
                    <Phone c={c} />
                    {c.platforms.map((p, k) => (
                      <span key={p} className={`tag tag--float tag--p${k}`}>{p}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}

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

        {/* 04 PROCESS */}
        <section className="section section--tint" id="process">
          <div className="container">
            <SectionHead num="04" word="PROCESS" tag={t.process.tag} title={t.process.title} accent={t.process.titleAccent} />
            <div className="keys">
              {t.process.steps.map((s, i) => (
                <article key={s.key} className={`keystep ${i === t.process.steps.length - 1 ? "keystep--enter" : ""}`} data-reveal>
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
                {t.contact.title} <em>{t.contact.titleAccent}</em>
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
              <ContactForm whatsapp={contact.whatsapp} labels={t.contact} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Marquee items={t.marquee} />
        <div className="container footer__inner">
          <div className="footer__big" aria-hidden="true" lang="en" dir="ltr">ALT CTRL DELETE</div>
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
    </>
  );
}
