"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./language-context";
import "./editorial-sections.css";

const editorialCopy = {
  ru: {
    manifestoWords: [
      { text: "ИИ-ролики", accent: true },
      { text: "и", accent: false },
      { text: "Reels,", accent: true },
      { text: "которые", accent: false },
      { text: "цепляют", accent: false },
      { text: "взгляд.", accent: false },
      { text: "Сайты", accent: true },
      { text: "и", accent: false },
      { text: "магазины,", accent: true },
      { text: "где", accent: false },
      { text: "удобно", accent: false },
      { text: "покупать.", accent: false },
      { text: "Telegram-боты,", accent: true },
      { text: "которые", accent: false },
      { text: "ведут", accent: false },
      { text: "клиента", accent: false },
      { text: "к", accent: false },
      { text: "заявке.", accent: false },
      { text: "Подключаюсь", accent: false },
      { text: "на", accent: false },
      { text: "любую", accent: false },
      { text: "отдельную", accent: false },
      { text: "задачу.", accent: true },
    ],
    founderName: "Влад Горшенин",
    founderRole: "ИИ-режиссёр и разработчик",
    proofNote:
      "Веду каждый проект лично — нужен ли вам один рекламный ролик, интернет-магазин или Telegram-бот. Быстрый старт, понятные сроки и прямая связь на каждом этапе.",
    stats: [
      { prefix: "", target: 50, suffix: "+", label: "Коммерческих проектов", meta: "Недвижимость · Fashion · Онлайн-школы" },
      { prefix: "3–", target: 14, suffix: " дн", label: "От задачи до запуска", meta: "Ролик, сайт, магазин или бот" },
      { prefix: "", target: 24, suffix: "ч", label: "Идея, сроки и смета", meta: "Личный ответ в Telegram" },
    ],
  },
  en: {
    manifestoWords: [
      { text: "AI", accent: true },
      { text: "commercials", accent: true },
      { text: "and", accent: false },
      { text: "Reels", accent: true },
      { text: "that", accent: false },
      { text: "stop", accent: false },
      { text: "the", accent: false },
      { text: "scroll.", accent: false },
      { text: "Websites", accent: true },
      { text: "and", accent: false },
      { text: "stores", accent: true },
      { text: "built", accent: false },
      { text: "for", accent: false },
      { text: "easy", accent: false },
      { text: "checkout.", accent: false },
      { text: "Telegram", accent: true },
      { text: "bots", accent: true },
      { text: "that", accent: false },
      { text: "turn", accent: false },
      { text: "traffic", accent: false },
      { text: "into", accent: false },
      { text: "leads.", accent: false },
      { text: "Book", accent: false },
      { text: "the", accent: false },
      { text: "exact", accent: false },
      { text: "task", accent: true },
      { text: "you", accent: false },
      { text: "need.", accent: true },
    ],
    founderName: "Vlad Gorshenin",
    founderRole: "AI Commercial Director & Product Engineer",
    proofNote:
      "I lead every project personally — whether you need a single AI commercial, an online store or a Telegram bot. Fast start, clear timelines and direct communication.",
    stats: [
      { prefix: "", target: 50, suffix: "+", label: "Commercial projects", meta: "Real Estate · Fashion · EdTech" },
      { prefix: "3–", target: 14, suffix: "d", label: "From brief to launch", meta: "Video, website, store or bot" },
      { prefix: "", target: 24, suffix: "h", label: "Concept, timeline & quote", meta: "Personal reply on Telegram" },
    ],
  },
} as const;

const CLIENT_NAMES = [
  "LIST",
  "METALLIST",
  "STATUS TEAM",
  "STATUS SHOP",
  "EASYCODE",
  "MACARUN",
  "STANDUP",
  "PROXYGEX",
] as const;

function CountUp({ prefix = "", target, suffix, active }: { prefix?: string; target: number; suffix: string; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let raf = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <span className="ed-stat-value">
      {prefix}
      {active ? value : 0}
      <em>{suffix}</em>
    </span>
  );
}

export default function EditorialSections() {
  const { lang } = useLanguage();
  const manifestoRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const floatVideoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const proofRef = useRef<HTMLElement | null>(null);
  const [proofVisible, setProofVisible] = useState(false);

  const c = editorialCopy[lang];

  useEffect(() => {
    const section = manifestoRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      wordRefs.current.forEach((node) => {
        if (node) node.style.setProperty("--fill", "1");
      });
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -80 || rect.top > vh + 80) return;
      const start = vh * 0.86;
      const end = vh * 0.24;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end + rect.height * 0.35)));
      const total = c.manifestoWords.length;

      const shift = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / (vh * 0.8)));
      section.style.setProperty("--ed-shift", shift.toFixed(3));

      wordRefs.current.forEach((node, idx) => {
        if (!node) return;
        const wordPos = idx / Math.max(1, total - 1);
        const softEdge = 0.14;
        const local = Math.max(0, Math.min(1, (progress - wordPos * (1 - softEdge)) / softEdge));
        node.style.setProperty("--fill", local.toFixed(3));
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [c.manifestoWords.length]);

  useEffect(() => {
    const section = manifestoRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    if (reducedMotion || isMobile) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        floatVideoRefs.current.forEach((video) => {
          if (!video) return;
          if (entry.isIntersecting && !document.hidden) {
            if (video.paused) void video.play().catch(() => undefined);
          } else if (!video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.15 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = proofRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProofVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ed-band">
      <section className="ed-manifesto" ref={manifestoRef} aria-label="Manifesto">
        <div className="ed-float-field" aria-hidden="true">
          <div className="ed-float-card ed-float-1">
            <video
              ref={(el) => { floatVideoRefs.current[0] = el; }}
              src="/pro1.mp4"
              poster="/posters/pro1.jpg"
              muted
              loop
              playsInline
              preload="none"
            />
          </div>
          <div className="ed-float-card ed-float-2">
            <img src={lang === "en" ? "/dev/statusteam-en.jpg" : "/dev/statusteam.jpg"} alt="" width={1440} height={900} loading="lazy" />
          </div>
          <div className="ed-float-card ed-float-3">
            <img src={lang === "en" ? "/dev/status-shop-en.jpg" : "/dev/status-shop.jpg"} alt="" width={1440} height={900} loading="lazy" />
          </div>
          <div className="ed-float-card ed-float-4">
            <video
              ref={(el) => { floatVideoRefs.current[1] = el; }}
              src="/status.mp4"
              poster="/posters/status.jpg"
              muted
              loop
              playsInline
              preload="none"
            />
          </div>
          <div className="ed-float-card ed-float-5">
            <img src="/posters/pro2.jpg" alt="" width={1280} height={720} loading="lazy" />
          </div>
        </div>
        <span className="ed-manifesto-vignette" aria-hidden="true" />

        <div className="ed-manifesto-inner">
          <p className="ed-manifesto-text">
            {c.manifestoWords.map((word, idx) => (
              <span
                key={`${lang}-${idx}`}
                ref={(el) => { wordRefs.current[idx] = el; }}
                className={`ed-word ${word.accent ? "ed-word-accent" : ""}`}
              >
                {word.text}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className={`ed-proof ${proofVisible ? "is-visible" : ""}`} ref={proofRef}>
        <div className="ed-proof-panel">
          <div className="ed-proof-head">
            <div className="ed-founder">
              <div className="ed-founder-avatar">
                <img src="/vlad.jpg" alt={c.founderName} width={520} height={520} loading="lazy" />
              </div>
              <div className="ed-founder-meta">
                <h2>{c.founderName}</h2>
                <span className="ed-founder-role">{c.founderRole}</span>
              </div>
            </div>
            <p>{c.proofNote}</p>
          </div>

          <div className="ed-stats-grid">
            {c.stats.map((stat, index) => (
              <article
                className="ed-stat-card"
                key={stat.label}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <CountUp prefix={stat.prefix} target={stat.target} suffix={stat.suffix} active={proofVisible} />
                <h3>{stat.label}</h3>
                <p>{stat.meta}</p>
              </article>
            ))}
          </div>

          <div className="ed-clients">
            <div className="ed-clients-row" translate="no">
              {CLIENT_NAMES.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
