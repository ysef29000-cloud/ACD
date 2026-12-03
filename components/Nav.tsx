"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowIcon } from "./Icons";

type Props = {
  lang: "en" | "ar";
  labels: { about: string; services: string; work: string; process: string; contact: string; cta: string; switchLang: string };
};

export default function Nav({ lang, labels }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const home = lang === "en" ? "/" : "/ar";
  const other = lang === "en" ? "/ar" : "/";
  const links = [
    ["#about", labels.about],
    ["#services", labels.services],
    ["#work", labels.work],
    ["#process", labels.process],
    ["#contact", labels.contact],
  ];

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""}`}>
      <div className="nav__inner container">
        <Link href={home} className="nav__logo" aria-label="ACD | Alt Ctrl Delete">
          <Image src="/brand/acd-mark.png" alt="ACD" width={1080} height={625} priority />
        </Link>

        <nav className="nav__links" aria-label="Main">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <Link href={other} className="nav__lang" hrefLang={lang === "en" ? "ar" : "en"}>
            {labels.switchLang}
          </Link>
          <a href="#contact" className="btn btn--red btn--sm nav__cta">
            <span>{labels.cta}</span>
            <span className="btn__dot"><ArrowIcon /></span>
          </a>
          <button
            className="nav__burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
