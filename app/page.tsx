"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./language-context";
import EditorialSections from "./editorial-sections";
import ContactMascot from "./contact-mascot";
import { STATIC_WORKS } from "./works/works-data";
import { CONTACTS } from "./contacts";

const copy = {
  ru: {
    hero3: "БЕЗ",
    imagination: "ВООБРАЖЕНИЯ.",
    intro: "Рекламные ИИ-ролики, сайты, магазины и Telegram-боты, которые приводят заявки и продают.",
    heroCta: "Обсудить проект",
    ticker:
      "ИИ-РЕКЛАМА ✦ REELS И АВТО-КАНАЛЫ ✦ САЙТЫ И E-COMMERCE ✦ ВЕБ-ПРИЛОЖЕНИЯ ✦ TELEGRAM-БОТЫ ✦ ИИ-РЕКЛАМА ✦ REELS И АВТО-КАНАЛЫ ✦ САЙТЫ И E-COMMERCE ✦ ВЕБ-ПРИЛОЖЕНИЯ ✦ TELEGRAM-БОТЫ ✦",
    archiveTitle: "Больше роликов по нишам",
    archiveSub: "Недвижимость · Fashion · LED-экраны · Reels / Эксперты · Бренды и Кино",
    archiveCta: (count: number) => `Смотреть все работы (${count})`,
    formatsTitle: "ФОРМАТЫ РАБОТЫ",
    formatsSub: "Закажите отдельную задачу или запуск всей связки целиком.",
    formats: [
      {
        title: "ИИ-ролики и Reels",
        timeline: "3–7 дней",
        desc: "Рекламные ролики под продукт и системный выпуск Reels/Shorts для привлечения трафика.",
        cta: "Обсудить видео ↗",
        msg: "Привет! Хочу обсудить ИИ-ролики / ведение Reels-канала.",
        featured: false,
      },
      {
        title: "Сайты и магазины",
        timeline: "7–14 дней",
        desc: "Промо-сайты, интернет-магазины с онлайн-оплатой и доставкой, личные кабинеты и веб-сервисы.",
        cta: "Обсудить сайт ↗",
        msg: "Привет! Нужен сайт / интернет-магазин / веб-приложение.",
        featured: false,
      },
      {
        title: "Telegram-боты",
        timeline: "3–7 дней",
        desc: "Перевод трафика из Reels в Telegram, автовыдача материалов, рассылки и AI-помощники.",
        cta: "Обсудить бота ↗",
        msg: "Привет! Нужен Telegram-бот / автоматизация под наш проект.",
        featured: false,
      },
      {
        title: "Всё вместе под ключ",
        timeline: "10–21 день",
        desc: "Рекламный ролик + сайт или магазин + Telegram-бот. Готовая система трафика и продаж.",
        cta: "Обсудить проект ↗",
        msg: "Привет! Интересует комплексный запуск (видео + сайт + бот).",
        featured: true,
      },
    ],
    contact1: "ЕСТЬ ИДЕЯ?",
    contact2: "ДАДИМ ЕЙ ДВИЖЕНИЕ.",
    contactNote: "Опишите задачу или скиньте референс в Telegram — за 24 часа вернусь с идеей, сроками и точной сметой.",
    make: "Написать в Telegram",
    copyEmail: "Скопировать",
    copied: "Скопировано ✓",
  },
  en: {
    hero3: "WITHOUT",
    imagination: "IMAGINATION.",
    intro: "AI commercials, websites, online stores and Telegram bots built to bring leads and sales.",
    heroCta: "Start a project",
    ticker:
      "AI COMMERCIALS ✦ REELS & AUTO CHANNELS ✦ WEBSITES & E-COMMERCE ✦ WEB APPS ✦ TELEGRAM BOTS ✦ AI COMMERCIALS ✦ REELS & AUTO CHANNELS ✦ WEBSITES & E-COMMERCE ✦ WEB APPS ✦ TELEGRAM BOTS ✦",
    archiveTitle: "More videos by niche",
    archiveSub: "Real Estate · Fashion · LED Screens · Reels / Creators · Brands & Cinema",
    archiveCta: (count: number) => `View all works (${count})`,
    formatsTitle: "FORMATS & TIMELINES",
    formatsSub: "Book a single deliverable or launch the full system together.",
    formats: [
      {
        title: "AI Commercials & Reels",
        timeline: "3–7 days",
        desc: "Product commercials and ongoing Reels/Shorts production built to drive reach and traffic.",
        cta: "Discuss video ↗",
        msg: "Hi! I'd like to discuss AI commercials / Reels production.",
        featured: false,
      },
      {
        title: "Websites & Stores",
        timeline: "7–14 days",
        desc: "Promo sites, online stores with checkout and shipping, client portals and custom web apps.",
        cta: "Discuss website ↗",
        msg: "Hi! I need a website / online store / web app.",
        featured: false,
      },
      {
        title: "Telegram Bots",
        timeline: "3–7 days",
        desc: "Reels-to-Telegram lead funnels, automated product delivery, broadcasts and AI assistants.",
        cta: "Discuss bot ↗",
        msg: "Hi! I need a Telegram bot / workflow automation.",
        featured: false,
      },
      {
        title: "Full Launch",
        timeline: "10–21 days",
        desc: "Commercial video + website or store + Telegram bot. One ready-to-sell launch system.",
        cta: "Discuss project ↗",
        msg: "Hi! I'm interested in a full launch (video + website + bot).",
        featured: true,
      },
    ],
    contact1: "HAVE AN IDEA?",
    contact2: "LET’S PUT IT IN MOTION.",
    contactNote: "Send your goal or reference on WhatsApp or Telegram — within 24 hours I’ll reply with a concept, timeline and exact quote.",
    make: "Message on Telegram",
    whatsappCta: "Message on WhatsApp",
    whatsappSub: "Quick reply · Global clients",
    heroWhatsapp: "WhatsApp",
    copyEmail: "Copy",
    copied: "Copied ✓",
  },
} as const;

export default function Home() {
  const { lang } = useLanguage();
  const [emailCopied, setEmailCopied] = useState(false);
  const contactSectionRef = useRef<HTMLElement | null>(null);
  const c = copy[lang];

  useEffect(() => {
    const section = contactSectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("contact-is-visible");
          observer.disconnect();
        }
      },
      { threshold: .24 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = () => {
    void navigator.clipboard?.writeText("gorsheninai2001@gmail.com").then(() => {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    });
  };

  return (
    <main id="main-content">
      <section className="hero" id="top">
        <span className="hero-scrim" aria-hidden="true" />
        <h1 className="hero-enter hero-enter-1">
          <span />
          <span className="outline" />
          <span>{c.hero3} <i>{c.imagination}</i></span>
        </h1>

        <div className="hero-bottom hero-enter hero-enter-2">
          <div className="hero-bottom-left">
            <p>{c.intro}</p>
          </div>

          <div className="hero-cta-row">
            <a
              className="showreel-btn"
              href={CONTACTS.telegramUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>{c.heroCta}</span>
              <span className="showreel-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </a>

            {lang === "en" && (
              <a
                className="hero-whatsapp-btn"
                href={CONTACTS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2 22l5.12-1.52A9.9 9.9 0 1 0 12.04 2Zm5.76 14.03c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37h.58c.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.28.1 1.74.82 2.04.97.3.15.5.22.58.35.07.13.07.75-.17 1.43Z" />
                </svg>
                <span>{copy.en.heroWhatsapp}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <EditorialSections />

      <section className="work" id="work">
        <div className="projects" />
      </section>

      <section className="archive-strip" aria-label={lang === "ru" ? "Архив работ" : "Works archive"}>
        <div className="archive-strip-inner">
          <div className="archive-strip-copy">
            <h2>{c.archiveTitle}</h2>
            <p>{c.archiveSub}</p>
          </div>
          <Link href="/works" className="archive-strip-btn">
            <span>{c.archiveCta(STATIC_WORKS.length)}</span>
            <span className="archive-strip-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </span>
          </Link>
        </div>
      </section>

      <div className="ticker" aria-hidden="true"><div>{c.ticker}</div></div>

      <section className="formats" id="formats">
        <div className="formats-head">
          <h2>{c.formatsTitle}</h2>
          <p>{c.formatsSub}</p>
        </div>
        <div className="formats-grid">
          {c.formats.map((item) => (
            <article className={`format-card ${item.featured ? "is-featured" : ""}`} key={item.title}>
              <span className="format-time">{item.timeline}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <a
                className="format-cta"
                href={`https://t.me/gorshenin_ai?text=${encodeURIComponent(item.msg)}`}
                target="_blank"
                rel="noreferrer"
              >
                {item.cta}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section ref={contactSectionRef} className="contact" id="contact">
        <div className="contact-backdrop" aria-hidden="true"><span>START</span><span>START</span></div>
        <span className="contact-rule" aria-hidden="true" />
        <div className="contact-top" />
        <h2>
          <span className="contact-line"><b>{c.contact1}</b></span>
          <span className="contact-line contact-line-acid">
            <i>{c.contact2}</i>
            <span className="contact-car-pass" aria-hidden="true"><span className="contact-car-shadow" /><span className="contact-headlights" /><span className="contact-tail" /></span>
          </span>
        </h2>
        <div className="contact-action">
          <p className="contact-note">{c.contactNote}</p>
          <div className="contact-cta-stack">
            <div className="contact-mail-wrap">
              <ContactMascot />
              <a className="contact-mail" href={CONTACTS.telegramUrl} target="_blank" rel="noreferrer">
                <span className="contact-mail-copy">
                  <strong>{c.make}</strong>
                  <span>{CONTACTS.telegramHandle}</span>
                </span>
                <span className="contact-mail-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </div>

            {lang === "en" && (
              <a className="contact-whatsapp" href={CONTACTS.whatsappUrl} target="_blank" rel="noreferrer">
                <span className="contact-mail-copy">
                  <strong>{copy.en.whatsappCta}</strong>
                  <span>{copy.en.whatsappSub}</span>
                </span>
                <span className="contact-whatsapp-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2 22l5.12-1.52A9.9 9.9 0 1 0 12.04 2Zm5.76 14.03c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37h.58c.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.28.1 1.74.82 2.04.97.3.15.5.22.58.35.07.13.07.75-.17 1.43Z" />
                  </svg>
                </span>
              </a>
            )}

            <div className="contact-plates">
              <a
                className="contact-plate"
                href={lang === "ru" ? CONTACTS.instagramRuUrl : CONTACTS.instagramEnUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-plate-top">
                  <span className="contact-plate-label">{lang === "ru" ? "Instagram*" : "Instagram"}</span>
                  <svg className="contact-plate-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
                <strong className="contact-plate-value">
                  {lang === "ru" ? CONTACTS.instagramRuHandle : CONTACTS.instagramEnHandle}
                </strong>
              </a>

              <button
                type="button"
                className={`contact-plate contact-plate-email ${emailCopied ? "is-copied" : ""}`}
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                <span className="contact-plate-top">
                  <span className="contact-plate-label">Email</span>
                  <span className="contact-plate-badge">
                    {emailCopied ? c.copied : c.copyEmail}
                  </span>
                </span>
                <strong className="contact-plate-value">{CONTACTS.email}</strong>
              </button>
            </div>
            {lang === "ru" && (
              <p className="contact-legal-note">
                *Instagram принадлежит компании Meta, признанной экстремистской организацией и запрещённой на территории РФ.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
