"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "../language-context";
import {
  STATIC_WORKS,
  WORK_CATEGORIES,
  classifyUploadedCategory,
  type WorkCategory,
  type WorkItem,
} from "./works-data";
import "./works.css";

type UploadedMedia = {
  id: string;
  title: string;
  description: string;
  project: string;
  mediaType: "image" | "video";
  fileName: string;
  createdAt: string;
};

const copy = {
  ru: {
    back: "На главную",
    title: "ВСЕ РАБОТЫ",
    lead: "ИИ-реклама, Reels и брендовые ролики по нишам. Наведите для превью или кликните, чтобы открыть со звуком.",
    landscapeHeading: "ИИ-реклама и брендовые ролики (16:9)",
    portraitHeading: "Reels и вертикальный продакшн (9:16)",
    empty: "В этой категории пока нет роликов — скоро добавим новые кейсы.",
    ctaTitle: "Нужен ролик под ваш продукт?",
    ctaSub: "Пришлите задачу или референс в Telegram — за 24 часа предложу идею и оценку.",
    ctaBtn: "Обсудить проект",
    wantSimilar: "Хочу похожий ролик ↗",
    close: "Закрыть",
    prev: "Предыдущий",
    next: "Следующий",
  },
  en: {
    back: "Back home",
    title: "ALL WORKS",
    lead: "AI commercials, Reels and brand videos by niche. Hover to preview or click any piece to watch with sound.",
    landscapeHeading: "AI commercials & brand videos (16:9)",
    portraitHeading: "Reels & vertical production (9:16)",
    empty: "No videos in this category yet — more cases coming soon.",
    ctaTitle: "Need a commercial for your brand?",
    ctaSub: "Send your brief or reference on Telegram — I’ll reply within 24 hours with a concept and estimate.",
    ctaBtn: "Start a project",
    wantSimilar: "I want a similar video ↗",
    close: "Close",
    prev: "Previous",
    next: "Next",
  },
} as const;

function WorkCard({
  item,
  categoryLabel,
  lang,
  onSelect,
}: {
  item: WorkItem;
  categoryLabel: string;
  lang: "ru" | "en";
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      className={`work-card work-card-${item.orientation}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onSelect}
    >
      <div className="work-media">
        {item.poster && (
          <img
            src={item.poster}
            alt={item.title[lang]}
            width={item.orientation === "portrait" ? 720 : 1280}
            height={item.orientation === "portrait" ? 1280 : 720}
            loading="lazy"
          />
        )}
        {hovered && (
          <video
            src={item.video}
            poster={item.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        <span className="work-media-scrim" aria-hidden="true" />
        <span className="work-play-pill" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M4.5 2.8 13.2 8l-8.7 5.2V2.8Z" />
          </svg>
        </span>
      </div>

      <div className="work-meta">
        <div className="work-meta-copy">
          <strong>{item.title[lang]}</strong>
          <span>{categoryLabel}</span>
        </div>
      </div>
    </button>
  );
}

export default function WorksPage() {
  const { lang } = useLanguage();
  const [category, setCategory] = useState<WorkCategory>("all");
  const [uploaded, setUploaded] = useState<WorkItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const c = copy[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("cat") as WorkCategory | null;
    if (catParam && WORK_CATEGORIES.some((item) => item.id === catParam)) {
      setCategory(catParam);
    }
  }, []);

  const handleSelectCategory = (next: WorkCategory) => {
    setCategory(next);
    setSelectedIndex(null);
    const url = new URL(window.location.href);
    if (next === "all") {
      url.searchParams.delete("cat");
    } else {
      url.searchParams.set("cat", next);
    }
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
  };

  useEffect(() => {
    fetch("/api/media", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: unknown) => {
        const list = (data as { media?: UploadedMedia[] }).media ?? [];
        const mapped: WorkItem[] = list
          .filter((item) => item.mediaType === "video")
          .map((item) => {
            const cat = classifyUploadedCategory(`${item.project} ${item.title} ${item.description} ${item.fileName}`);
            return {
              id: `upload-${item.id}`,
              title: { ru: item.title || item.project || "Новый ролик", en: item.title || item.project || "New video" },
              category: cat,
              orientation: cat === "reels" ? "portrait" : "landscape",
              video: `/api/media/${item.id}`,
              year: item.createdAt?.slice(0, 4) || "2026",
            };
          });
        setUploaded(mapped);
      })
      .catch(() => setUploaded([]));
  }, []);

  const allWorks = useMemo(() => [...uploaded, ...STATIC_WORKS], [uploaded]);

  const counts = useMemo(() => {
    const map: Record<WorkCategory, number> = {
      all: allWorks.length,
      "real-estate": 0,
      fashion: 0,
      led: 0,
      reels: 0,
      products: 0,
    };
    for (const item of allWorks) {
      map[item.category] += 1;
    }
    return map;
  }, [allWorks]);

  const filtered = useMemo(
    () => (category === "all" ? allWorks : allWorks.filter((item) => item.category === category)),
    [allWorks, category],
  );

  const landscapeItems = useMemo(() => filtered.filter((i) => i.orientation === "landscape"), [filtered]);
  const portraitItems = useMemo(() => filtered.filter((i) => i.orientation === "portrait"), [filtered]);

  const categoryLabelMap = useMemo(() => {
    const map = {} as Record<Exclude<WorkCategory, "all">, string>;
    for (const cat of WORK_CATEGORIES) {
      if (cat.id !== "all") map[cat.id] = cat.label[lang];
    }
    return map;
  }, [lang]);

  const selectedItem = selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") {
        setSelectedIndex((curr) => (curr === null ? null : (curr + 1) % filtered.length));
      }
      if (event.key === "ArrowLeft") {
        setSelectedIndex((curr) => (curr === null ? null : (curr - 1 + filtered.length) % filtered.length));
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, filtered.length]);

  const openById = (id: string) => {
    const idx = filtered.findIndex((w) => w.id === id);
    if (idx >= 0) setSelectedIndex(idx);
  };

  return (
    <main className="works-page" id="main-content">
      <div className="works-inner">
        <Link href="/" className="works-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          <span>{c.back}</span>
        </Link>

        <header className="works-header">
          <div className="works-title-wrap">
            <h1>{c.title}</h1>
            <span className="works-count">{filtered.length}</span>
          </div>
          <p className="works-lead">{c.lead}</p>
        </header>

        <div className="works-filters" role="tablist" aria-label="Categories">
          {WORK_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`works-filter-btn ${active ? "is-active" : ""}`}
                onClick={() => handleSelectCategory(cat.id)}
              >
                <span>{cat.label[lang]}</span>
                <span className="works-filter-count">{counts[cat.id]}</span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="works-empty">{c.empty}</div>
        ) : (
          <>
            {landscapeItems.length > 0 && (
              <section className="works-group">
                {category === "all" && (
                  <div className="works-group-head">
                    <h2>{c.landscapeHeading}</h2>
                  </div>
                )}
                <div className="works-grid-landscape">
                  {landscapeItems.map((item) => (
                    <WorkCard
                      key={item.id}
                      item={item}
                      categoryLabel={categoryLabelMap[item.category]}
                      lang={lang}
                      onSelect={() => openById(item.id)}
                    />
                  ))}
                </div>
              </section>
            )}

            {portraitItems.length > 0 && (
              <section className="works-group">
                {category === "all" && (
                  <div className="works-group-head">
                    <h2>{c.portraitHeading}</h2>
                  </div>
                )}
                <div className="works-grid-portrait">
                  {portraitItems.map((item) => (
                    <WorkCard
                      key={item.id}
                      item={item}
                      categoryLabel={categoryLabelMap[item.category]}
                      lang={lang}
                      onSelect={() => openById(item.id)}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        <section className="works-cta">
          <div className="works-cta-copy">
            <h2>{c.ctaTitle}</h2>
            <p>{c.ctaSub}</p>
          </div>
          <a
            className="works-cta-btn"
            href="https://t.me/gorshenin_ai"
            target="_blank"
            rel="noreferrer"
          >
            <span>{c.ctaBtn}</span>
            <span className="works-cta-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </span>
          </a>
        </section>
      </div>

      {selectedItem && selectedIndex !== null && (
        <div
          className="works-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title[lang]}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="works-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="works-lightbox-top">
              <div className="works-lightbox-info">
                <h2>{selectedItem.title[lang]}</h2>
                <span>{categoryLabelMap[selectedItem.category]}</span>
              </div>
              <div className="works-lightbox-controls">
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="works-lb-nav"
                      onClick={() => setSelectedIndex((selectedIndex - 1 + filtered.length) % filtered.length)}
                      aria-label={c.prev}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="works-lb-nav"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % filtered.length)}
                      aria-label={c.next}
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="works-lb-close"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={c.close}
                >
                  {c.close} ×
                </button>
              </div>
            </div>

            <div className="works-lightbox-stage">
              <video
                key={selectedItem.video}
                src={selectedItem.video}
                poster={selectedItem.poster}
                controls
                autoPlay
                playsInline
              />
            </div>

            <div className="works-lightbox-foot">
              <span className="works-lightbox-counter">
                {selectedIndex + 1} / {filtered.length}
              </span>
              <a
                className="works-lightbox-order"
                href={`https://t.me/gorshenin_ai?text=${encodeURIComponent(
                  lang === "ru"
                    ? `Привет! Хочу похожий ролик, как «${selectedItem.title.ru}».`
                    : `Hi! I'd like a similar video to "${selectedItem.title.en}".`,
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                {c.wantSimilar}
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
