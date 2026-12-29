"use client";

import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "./language-context";
import styles from "./portfolio-showcase.module.css";

type MediaItem = {
  id: string;
  title: string;
  description: string;
  project: string;
  mediaType: "image" | "video";
  mimeType: string;
  fileName: string;
  size: number;
  createdAt: string;
};

const cinemaFilms = [
  {
    number: "01",
    title: { ru: "ЗОЛОТОЙ ПЕСОК", en: "GOLD DUST" },
    niche: { ru: "LED-экраны", en: "Stage LED" },
    video: "/works/led-gold.mp4",
    poster: "/posters/led-gold.jpg",
    focus: "50% 50%",
    keywords: ["gold", "золот", "led"],
  },
  {
    number: "02",
    title: { ru: "МЕТАЛЛИСТ", en: "METALLIST" },
    niche: { ru: "Недвижимость", en: "Real Estate" },
    video: "/pro2.mp4",
    poster: "/posters/pro2.jpg",
    focus: "56% 42%",
    keywords: ["металлист", "metalist", "metallist"],
  },
  {
    number: "03",
    title: { ru: "STATUS TEAM", en: "STATUS TEAM" },
    niche: { ru: "Fashion-шоу", en: "Fashion Show" },
    video: "/status.mp4",
    poster: "/posters/status.jpg",
    focus: "50% 42%",
    keywords: ["status team", "status", "показ мод", "fashion", "runway"],
  },
  {
    number: "04",
    title: { ru: "КРИСТАЛЛ", en: "CRYSTAL LED" },
    niche: { ru: "LED-экраны", en: "Stage LED" },
    video: "/works/led-snowmaiden.mp4",
    poster: "/posters/led-snowmaiden.jpg",
    focus: "50% 50%",
    keywords: ["снегурочка", "snowmaiden", "crystal"],
  },
] as const;

const devProjects = [
  {
    number: "01",
    slug: "statusteam",
    image: { ru: "/dev/statusteam.jpg", en: "/dev/statusteam-en.jpg" },
    url: undefined as string | undefined,
    highlights: {
      ru: [
        "Приём заявок и регистрация участников",
        "Автоматическая отправка QR-билетов",
        "Плавная анимация и адаптация под телефоны",
      ],
      en: [
        "Online applications & guest registration",
        "Instant QR ticket delivery after signup",
        "Smooth animations on desktop & mobile",
      ],
    },
    ru: {
      title: "STATUS TEAM",
      short: "Промо-сайт для крупного fashion-шоу: презентует событие, собирает заявки и выдаёт билеты.",
    },
    en: {
      title: "STATUS TEAM",
      short: "Interactive event website for a fashion show — showcases the brand, collects applications and issues tickets.",
    },
  },
  {
    number: "02",
    slug: "status-shop",
    image: { ru: "/dev/status-shop.jpg", en: "/dev/status-shop-en.jpg" },
    url: "https://statusteamshop.ru",
    highlights: {
      ru: [
        "Онлайн-оплата и автоматические чеки",
        "Расчёт доставки и выбор пунктов выдачи",
        "Личный кабинет, учёт склада и админка",
      ],
      en: [
        "Online checkout with instant receipts",
        "Automated shipping rates & delivery tracking",
        "Admin dashboard for orders & inventory",
      ],
    },
    ru: {
      title: "STATUS SHOP",
      short: "Полноценный интернет-магазин бренда с каталогом, онлайн-оплатой, доставкой и панелью управления заказами.",
    },
    en: {
      title: "STATUS SHOP",
      short: "Full-featured online store built from scratch — catalog, online checkout, shipping and order management.",
    },
  },
  {
    number: "03",
    slug: "bots-apps",
    image: { ru: "/dev/bots-apps.jpg", en: "/dev/bots-apps-en.jpg" },
    url: undefined as string | undefined,
    highlights: {
      ru: [
        "Перевод зрителей из Reels в заявки в Telegram",
        "Автовыдача материалов и проверка подписки",
        "Рассылки, аналитика и AI-помощники для команды",
      ],
      en: [
        "Turns Reels & social traffic into Telegram leads",
        "Automated lead magnets & subscription checks",
        "Broadcasts, analytics & custom AI assistants",
      ],
    },
    ru: {
      title: "БОТЫ И ВЕБ-СЕРВИСЫ",
      short: "Telegram-боты и веб-приложения, которые собирают заявки, выдают продукты и автоматизируют рутину бизнеса.",
    },
    en: {
      title: "BOTS & WEB APPS",
      short: "Telegram bots and custom web apps that capture leads, deliver digital products and automate daily operations.",
    },
  },
] as const;

const showcaseCopy = {
  ru: {
    cinemaTitle: "ИИ-РЕКЛАМА",
    reelsTitle: "REELS И АВТО-КАНАЛЫ",
    devTitle: "САЙТЫ, МАГАЗИНЫ И БОТЫ",
  },
  en: {
    cinemaTitle: "AI COMMERCIALS",
    reelsTitle: "REELS & AUTO CHANNELS",
    devTitle: "WEBSITES, STORES & BOTS",
  },
} as const;

const schools = [
  { number: "01", name: "ANKEVEN", video: "/works/ankeven.mp4", poster: "/posters/ankeven.jpg", keywords: ["ankeven", "анкевен"] },
  { number: "02", name: "STAGE LED", video: "/works/led-stage-intro.mp4", poster: "/posters/led-stage-intro.jpg", keywords: ["intro", "led", "stage"] },
  { number: "03", name: "EMBERS", video: "/works/led-embers.mp4", poster: "/posters/led-embers-916.jpg", keywords: ["embers", "искры"] },
  { number: "04", name: "MORNING DEW", video: "/works/led-dew.mp4", poster: "/posters/led-dew-916.jpg", keywords: ["dew", "роса"] },
] as const;

function searchText(item: MediaItem) {
  return `${item.title} ${item.description} ${item.project} ${item.fileName}`.toLowerCase();
}

function matchingVideos(media: MediaItem[], keywords: readonly string[]) {
  return media.filter((item) => item.mediaType === "video" && keywords.some((keyword) => searchText(item).includes(keyword)));
}

function VideoOrSlot({ item, src, poster, label, objectPosition, active = true, lazy = false }: { item?: MediaItem; src?: string; poster?: string; label: string; objectPosition?: string; active?: boolean; lazy?: boolean }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const videoSrc = src ?? (item ? `/api/media/${item.id}` : undefined);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [videoSrc, active, lazy]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active && inView) {
      if (video.paused) void video.play().catch(() => undefined);
    } else if (!video.paused) {
      video.pause();
    }
  }, [active, inView]);

  if (!videoSrc) {
    return (
      <div className={styles.videoSlot}>
        <span>VIDEO SLOT</span>
        <small>{label}</small>
      </div>
    );
  }

  if (lazy && !active) {
    return null;
  }

  return (
    <video
      ref={videoRef}
      className={styles.previewVideo}
      src={videoSrc}
      poster={poster}
      style={objectPosition ? { objectPosition } : undefined}
      muted
      loop
      playsInline
      preload={active && inView ? "auto" : "none"}
    />
  );
}

export default function PortfolioShowcase() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [activeFilm, setActiveFilm] = useState<number>(0);
  const [cinemaActive, setCinemaActive] = useState(false);
  const [activeSchool, setActiveSchool] = useState<number | null>(null);

  const realEstateStageRef = useRef<HTMLElement | null>(null);
  const realEstateFrameRef = useRef<HTMLDivElement | null>(null);
  const cinemaHeadRef = useRef<HTMLDivElement | null>(null);
  const schoolsStageRef = useRef<HTMLElement | null>(null);
  const schoolsFrameRef = useRef<HTMLDivElement | null>(null);
  const schoolsHeadRef = useRef<HTMLDivElement | null>(null);
  const devStageRef = useRef<HTMLElement | null>(null);
  const devFrameRef = useRef<HTMLDivElement | null>(null);
  const coarsePointerRef = useRef(false);

  useEffect(() => {
    if (pathname !== "/") {
      setHost(null);
      return;
    }

    const work = document.querySelector<HTMLElement>(".work");
    const projects = work?.querySelector<HTMLElement>(".projects");
    if (!work || !projects) return;

    const mount = document.createElement("div");
    mount.className = styles.host;
    mount.dataset.portfolioShowcase = "true";
    projects.appendChild(mount);
    work.classList.add("portfolio-showcase-mounted");

    const mountFrame = requestAnimationFrame(() => setHost(mount));

    return () => {
      cancelAnimationFrame(mountFrame);
      work.classList.remove("portfolio-showcase-mounted");
      mount.remove();
      setHost(null);
    };
  }, [pathname]);

  useEffect(() => {
    fetch("/api/media", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: unknown) => setMedia((data as { media?: MediaItem[] }).media ?? []))
      .catch(() => setMedia([]));
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const syncPointer = () => { coarsePointerRef.current = mediaQuery.matches; };
    syncPointer();
    mediaQuery.addEventListener("change", syncPointer);
    return () => mediaQuery.removeEventListener("change", syncPointer);
  }, []);

  useEffect(() => {
    if (!host) return;

    const mobileQuery = window.matchMedia("(max-width: 760px), (hover: none), (pointer: coarse)");

    if (mobileQuery.matches) {
      const cinemaStage = realEstateStageRef.current;
      const cinemaFrame = realEstateFrameRef.current;
      const schoolsFrame = schoolsFrameRef.current;
      const devFrame = devFrameRef.current;
      if (cinemaFrame) {
        cinemaFrame.style.transform = "";
        cinemaFrame.classList.add(styles.portalStarted);
      }
      if (schoolsFrame) schoolsFrame.style.transform = "";
      if (devFrame) devFrame.classList.add(styles.devStarted);
      if (cinemaHeadRef.current) cinemaHeadRef.current.style.opacity = "1";
      if (schoolsHeadRef.current) schoolsHeadRef.current.style.opacity = "1";

      if (!cinemaStage) return;
      const observer = new IntersectionObserver(
        ([entry]) => setCinemaActive(entry.isIntersecting),
        { threshold: 0.05 },
      );
      observer.observe(cinemaStage);
      return () => observer.disconnect();
    }

    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cinemaStage = realEstateStageRef.current;
        const cinemaFrame = realEstateFrameRef.current;
        const schoolsStage = schoolsStageRef.current;
        const schoolsFrame = schoolsFrameRef.current;
        const devStage = devStageRef.current;
        const devFrame = devFrameRef.current;
        if (!cinemaStage || !cinemaFrame || !schoolsStage || !schoolsFrame || !devStage || !devFrame) return;

        const viewport = window.innerHeight;
        const cinemaTop = cinemaStage.getBoundingClientRect().top;
        const schoolsTop = schoolsStage.getBoundingClientRect().top;
        const devTop = devStage.getBoundingClientRect().top;
        const clamp = (value: number) => Math.max(0, Math.min(1, value));

        const cinemaEnter = clamp((viewport - cinemaTop) / viewport);
        const schoolsCover = clamp((viewport - schoolsTop) / Math.max(1, viewport - 14));
        const devCover = clamp((viewport - devTop) / Math.max(1, viewport - 28));

        if (cinemaHeadRef.current) {
          cinemaHeadRef.current.style.opacity = clamp(1 - Math.max(0, schoolsCover - 0.52) / 0.32).toFixed(3);
        }
        if (schoolsHeadRef.current) {
          schoolsHeadRef.current.style.opacity = clamp(1 - Math.max(0, devCover - 0.52) / 0.32).toFixed(3);
        }

        cinemaFrame.style.transform = schoolsCover > 0.001
          ? `translate3d(0, ${(-schoolsCover * 2.2).toFixed(2)}vh, 0) rotate(${(-schoolsCover * .44).toFixed(3)}deg) scale(${(1 - schoolsCover * .036).toFixed(4)})`
          : "none";

        schoolsFrame.style.transform = devCover > 0.001
          ? `translate3d(0, ${(-devCover * 2.2).toFixed(2)}vh, 0) rotate(${(devCover * .44).toFixed(3)}deg) scale(${(1 - devCover * .036).toFixed(4)})`
          : "none";

        setCinemaActive(cinemaEnter > 0.1 && schoolsCover < 0.92);

        if (cinemaEnter > .08) cinemaFrame.classList.add(styles.portalStarted);
        if (cinemaEnter < .025) cinemaFrame.classList.remove(styles.portalStarted);

        if (devCover > .08) devFrame.classList.add(styles.devStarted);
        if (devCover < .025) devFrame.classList.remove(styles.devStarted);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [host]);

  const filmVideos = useMemo(
    () => cinemaFilms.map((film) => matchingVideos(media, film.keywords)),
    [media],
  );

  const schoolVideos = useMemo(
    () => schools.map((school) => matchingVideos(media, school.keywords)),
    [media],
  );

  if (!host) return null;

  const c = showcaseCopy[lang];
  const currentFilm = cinemaFilms[activeFilm] ?? cinemaFilms[0];
  const currentFilmUpload = filmVideos[activeFilm]?.[0];

  return createPortal(
    <div className={styles.caseDeck}>
      {/* CARD 1: AI COMMERCIALS & FILMS (Real Estate + Fashion unified) */}
      <section className={styles.realEstateStage} ref={realEstateStageRef}>
        <div className={styles.realEstate} ref={realEstateFrameRef}>
          <div className={styles.skyCinema} key={currentFilm.number}>
            <img
              className={styles.previewVideo}
              src={currentFilm.poster}
              alt=""
              aria-hidden="true"
              style={{ objectPosition: currentFilm.focus }}
            />
            <VideoOrSlot
              src={currentFilm.video}
              item={currentFilmUpload}
              poster={currentFilm.poster}
              label={currentFilm.title[lang]}
              objectPosition={currentFilm.focus}
              active={cinemaActive}
            />
            <span className={styles.skyCinemaScrim} aria-hidden="true" />
          </div>

          <div className={styles.sectionTop} ref={cinemaHeadRef}>
            <span aria-hidden="true" />
            <h2 id="real-estate-title">{c.cinemaTitle}</h2>
            <span aria-hidden="true" />
          </div>

          <div className={styles.cinemaSpacer} aria-hidden="true" />

          <div className={styles.cinemaDock} role="tablist" aria-label={c.cinemaTitle}>
            {cinemaFilms.map((film, index) => {
              const isActive = activeFilm === index;
              return (
                <button
                  type="button"
                  role="tab"
                  key={film.number}
                  aria-selected={isActive}
                  className={`${styles.cinemaTab} ${isActive ? styles.cinemaTabActive : ""}`}
                  onMouseEnter={() => setActiveFilm(index)}
                  onFocus={() => setActiveFilm(index)}
                  onClick={() => setActiveFilm(index)}
                >
                  <span className={styles.cinemaTabBar} aria-hidden="true" />
                  <span className={styles.cinemaTabThumb} aria-hidden="true">
                    <img src={film.poster} alt="" width={160} height={96} loading="lazy" />
                  </span>
                  <span className={styles.cinemaTabMeta}>
                    <strong className={styles.cinemaTabTitle}>{film.title[lang]}</strong>
                    <span className={styles.cinemaTabNiche}>{film.niche[lang]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className={styles.stagePause} aria-hidden="true" />

      {/* CARD 2: REELS & AUTO CHANNELS */}
      <section className={styles.schoolsStage} ref={schoolsStageRef}>
        <div className={styles.schools} ref={schoolsFrameRef}>
          <div className={styles.schoolHeading} ref={schoolsHeadRef}>
            <span aria-hidden="true" />
            <h2 id="schools-title">{c.reelsTitle}</h2>
            <span aria-hidden="true" />
          </div>

          <div
            className={styles.schoolPanels}
            onMouseLeave={() => {
              if (!coarsePointerRef.current) setActiveSchool(null);
            }}
          >
            {schools.map((school, index) => {
              const isActive = activeSchool === index;
              const anyActive = activeSchool !== null;
              const primaryVideo = schoolVideos[index]?.[0];

              return (
                <button
                  type="button"
                  key={school.name}
                  className={`${styles.schoolPanel} ${isActive ? styles.schoolPanelActive : ""} ${anyActive && !isActive ? styles.schoolPanelCompressed : ""}`}
                  onMouseEnter={() => setActiveSchool(index)}
                  onFocus={() => {
                    if (!coarsePointerRef.current) setActiveSchool(index);
                  }}
                  onBlur={() => {
                    if (!coarsePointerRef.current) setActiveSchool(null);
                  }}
                  onClick={() => setActiveSchool((current) => (current === index ? null : index))}
                  aria-label={school.name}
                  aria-pressed={isActive}
                >
                  <div className={styles.schoolInner}>
                    <div className={styles.schoolFront}>
                      <img className={styles.schoolPoster} src={school.poster} alt={school.name} width={720} height={1280} loading="lazy" />
                      <span className={styles.schoolScrim} aria-hidden="true" />
                      <div className={styles.logoPlaceholder}>
                        <strong>{school.name}</strong>
                      </div>
                      <span className={styles.schoolPlayBadge} aria-hidden="true">
                        <svg viewBox="0 0 16 16"><path d="M4.5 2.8 13.2 8l-8.7 5.2V2.8Z" /></svg>
                      </span>
                    </div>
                    <div className={styles.schoolBack}>
                      <VideoOrSlot src={school.video} item={primaryVideo} label={school.name} active={isActive} lazy />
                      <div className={styles.schoolBackOverlay} />
                      <div className={styles.schoolBackCopy}>
                        <strong>{school.name}</strong>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className={styles.stagePause} aria-hidden="true" />

      {/* CARD 3: WEBSITES, STORES & BOTS */}
      <section className={styles.devStage} ref={devStageRef}>
        <div className={styles.dev} ref={devFrameRef}>
          <div className={styles.devTopline}>
            <span aria-hidden="true" />
            <h2>{c.devTitle}</h2>
            <span aria-hidden="true" />
          </div>

          <div className={styles.devGrid}>
            {devProjects.map((project) => {
              const text = project[lang];
              const cardInner = (
                <>
                  <div className={styles.devMedia}>
                    <img src={project.image[lang]} alt={text.title} width={1440} height={900} loading="lazy" />
                    {project.url && <span className={styles.devArrow} aria-hidden="true">↗</span>}
                  </div>

                  <div className={styles.devBody}>
                    <h3>{text.title}</h3>
                    <p>{text.short}</p>
                    <div className={styles.devHighlights}>
                      {project.highlights[lang].map((line) => (
                        <div className={styles.devHighlightRow} key={line}>
                          <span className={styles.devHighlightDot} aria-hidden="true" />
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              );

              if (project.url) {
                return (
                  <a
                    key={project.slug}
                    className={styles.devCard}
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {cardInner}
                  </a>
                );
              }

              return (
                <article key={project.slug} className={styles.devCard}>
                  {cardInner}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className={styles.stagePauseEnd} aria-hidden="true" />
    </div>,
    host,
  );
}
