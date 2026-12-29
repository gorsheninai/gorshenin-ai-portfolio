"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "./language-context";
import { CONTACTS } from "./contacts";

const chromeCopy = {
  ru: {
    chromeAria: "Контакты Gorshenin Production",
    lockupAria: "GORSHENIN PRODUCTION — ИИ-продакшн, разработка и автоматизация",
    subLead: "ии-продакшн · разработка ·",
    subAccent: "автоматизация",
    telegramAria: "Написать в Telegram",
    telegramLabel: "Telegram",
    whatsappAria: "Написать в WhatsApp",
    whatsappLabel: "WhatsApp",
    langAria: "Переключение языка",
  },
  en: {
    chromeAria: "Gorshenin Production contacts",
    lockupAria: "GORSHENIN PRODUCTION — AI production, dev and automation",
    subLead: "ai production · dev ·",
    subAccent: "automation",
    telegramAria: "Message on Telegram",
    telegramLabel: "Telegram",
    whatsappAria: "Message on WhatsApp",
    whatsappLabel: "WhatsApp",
    langAria: "Switch language",
  },
} as const;

export default function SiteChrome() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      setPastHero(true);
      return;
    }

    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting);
      },
      { rootMargin: "-110px 0px 0px 0px", threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname.startsWith("/studio")) return null;

  const c = chromeCopy[lang];

  return (
    <div className={`gorshenin-chrome ${pastHero ? "is-past-hero" : ""}`} aria-label={c.chromeAria}>
      <div className="gorshenin-lang" role="group" aria-label={c.langAria}>
        <button
          type="button"
          className={`gorshenin-lang-btn ${lang === "ru" ? "is-active" : ""}`}
          onClick={() => setLang("ru")}
          aria-pressed={lang === "ru"}
        >
          RU
        </button>
        <button
          type="button"
          className={`gorshenin-lang-btn ${lang === "en" ? "is-active" : ""}`}
          onClick={() => setLang("en")}
          aria-pressed={lang === "en"}
        >
          EN
        </button>
      </div>

      <div
        className="gorshenin-lockup"
        aria-label={c.lockupAria}
        aria-hidden={pastHero}
      >
        <div className="gorshenin-lockup-title" translate="no">
          <span>GORSHENIN</span>
          <span className="production-print-word" aria-label="PRODUCTION">
            <span className="production-print-red" aria-hidden="true">PRODUCTION</span>
            <span className="production-print-blue" aria-hidden="true">PRODUCTION</span>
            <span className="production-print-main">PRODUCTION</span>
          </span>
        </div>
        <div className="gorshenin-lockup-sub">
          {c.subLead} <span>{c.subAccent}</span>
        </div>
      </div>

      <div className="gorshenin-socials">
        <button
          type="button"
          className="gorshenin-social-button gorshenin-lang-mobile-btn"
          onClick={() => setLang(lang === "ru" ? "en" : "ru")}
          aria-label={c.langAria}
        >
          {lang === "ru" ? "EN" : "RU"}
        </button>

        {lang === "en" && (
          <>
            <a
              className="gorshenin-social-button gorshenin-instagram"
              href={CONTACTS.instagramEnUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Instagram — ${CONTACTS.instagramEnHandle}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" />
                <circle cx="12" cy="12" r="4.1" />
                <circle className="icon-fill" cx="17.55" cy="6.55" r="1.05" />
              </svg>
            </a>

            <a
              className="gorshenin-social-button gorshenin-whatsapp"
              href={CONTACTS.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={c.whatsappAria}
            >
              <span>{c.whatsappLabel}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2 22l5.12-1.52A9.9 9.9 0 1 0 12.04 2Zm5.76 14.03c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37h.58c.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.28.1 1.74.82 2.04.97.3.15.5.22.58.35.07.13.07.75-.17 1.43Z" />
              </svg>
            </a>
          </>
        )}

        <a
          className="gorshenin-social-button gorshenin-telegram"
          href={CONTACTS.telegramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={c.telegramAria}
        >
          <span>{c.telegramLabel}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21.35 3.12 18.2 20.07c-.24 1.2-.87 1.49-1.77.93l-4.8-3.54-2.32 2.23c-.26.26-.47.47-.96.47l.34-4.89 8.91-8.05c.39-.34-.08-.53-.6-.19L5.98 13.97 1.24 12.49c-1.03-.32-1.05-1.03.22-1.53L19.98 3.8c.86-.31 1.61.2 1.37-.68Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
