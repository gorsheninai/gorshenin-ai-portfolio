export type WorkCategory = "all" | "real-estate" | "fashion" | "reels" | "products";

export type WorkItem = {
  id: string;
  title: { ru: string; en: string };
  category: Exclude<WorkCategory, "all">;
  orientation: "landscape" | "portrait";
  video: string;
  poster?: string;
  year?: string;
};

export const WORK_CATEGORIES: Array<{
  id: WorkCategory;
  label: { ru: string; en: string };
}> = [
  { id: "all", label: { ru: "Все", en: "All" } },
  { id: "real-estate", label: { ru: "Недвижимость", en: "Real Estate" } },
  { id: "fashion", label: { ru: "Fashion", en: "Fashion" } },
  { id: "reels", label: { ru: "Reels / Эксперты", en: "Reels / Creators" } },
  { id: "products", label: { ru: "Бренды / Кино", en: "Brands / Cinema" } },
];

export const STATIC_WORKS: WorkItem[] = [
  // ── 16:9 Cinema Commercials & Brand Films (12 works) ──
  {
    id: "list",
    title: { ru: "ЛИСТ — Имиджевый ролик", en: "LIST — Brand Commercial" },
    category: "real-estate",
    orientation: "landscape",
    video: "/pro1.mp4",
    poster: "/posters/pro1.jpg",
    year: "2026",
  },
  {
    id: "metallist",
    title: { ru: "МЕТАЛЛИСТ — ТВ-реклама", en: "METALLIST — TV Commercial" },
    category: "real-estate",
    orientation: "landscape",
    video: "/pro2.mp4",
    poster: "/posters/pro2.jpg",
    year: "2026",
  },
  {
    id: "status-team-fashion",
    title: { ru: "STATUS TEAM — Показ мод", en: "STATUS TEAM — Fashion Show" },
    category: "fashion",
    orientation: "landscape",
    video: "/status.mp4",
    poster: "/posters/status.jpg",
    year: "2026",
  },
  {
    id: "re-dream-film",
    title: { ru: "СОН — Фэнтези-реклама", en: "THE DREAM — Fantasy Commercial" },
    category: "products",
    orientation: "landscape",
    video: "/works/re-dream-film.mp4",
    poster: "/posters/re-dream-film.jpg",
    year: "2026",
  },
  {
    id: "re-family-film",
    title: { ru: "ТВОЙ ДОМ — Семейная реклама", en: "YOUR HOME — Family Commercial" },
    category: "real-estate",
    orientation: "landscape",
    video: "/works/re-family-film.mp4",
    poster: "/posters/re-family-film.jpg",
    year: "2026",
  },
  {
    id: "re-platinum-film",
    title: { ru: "ЖК ПЛАТИНУМ — Кинопрезентация", en: "PLATINUM — Architectural Film" },
    category: "real-estate",
    orientation: "landscape",
    video: "/works/re-platinum-film.mp4",
    poster: "/posters/re-platinum-film.jpg",
    year: "2026",
  },
  {
    id: "re-commercial",
    title: { ru: "КЛЮЧИ ОТ ДОМА — ИИ-реклама", en: "KEYS TO HOME — AI Commercial" },
    category: "real-estate",
    orientation: "landscape",
    video: "/works/re-commercial.mp4",
    poster: "/posters/re-commercial.jpg",
    year: "2026",
  },
  {
    id: "re-cat-story",
    title: { ru: "ИСТОРИЯ КОТА — Сюжетная реклама", en: "CAT STORY — Narrative Ad" },
    category: "products",
    orientation: "landscape",
    video: "/works/re-cat-story.mp4",
    poster: "/posters/re-cat-story.jpg",
    year: "2026",
  },
  {
    id: "re-city-history",
    title: { ru: "ИСТОРИЯ ГОРОДА — Живописная анимация", en: "CITY HISTORY — Painterly Animation" },
    category: "products",
    orientation: "landscape",
    video: "/works/re-city-history.mp4",
    poster: "/posters/re-city-history.jpg",
    year: "2026",
  },
  {
    id: "architecture",
    title: { ru: "ИСТОРИЧЕСКИЙ ЦЕНТР", en: "HISTORIC CENTER" },
    category: "real-estate",
    orientation: "landscape",
    video: "/pro4.mp4",
    poster: "/posters/pro4.jpg",
    year: "2026",
  },
  {
    id: "brand-showreel",
    title: { ru: "БРЕНДОВЫЕ ИИ-РОЛИКИ", en: "BRAND AI COMMERCIALS" },
    category: "products",
    orientation: "landscape",
    video: "/present.mp4",
    poster: "/posters/present.jpg",
    year: "2026",
  },
  {
    id: "orenburg-district",
    title: { ru: "НОВЫЙ РАЙОН — Облёт", en: "NEW DISTRICT — Aerial" },
    category: "real-estate",
    orientation: "landscape",
    video: "/pro3.mp4",
    poster: "/posters/pro3.jpg",
    year: "2025",
  },

  // ── 9:16 Fashion, Architecture, Expert Reels & VFX (18 works) ──
  {
    id: "ankeven",
    title: { ru: "ANKEVEN — Fashion-кампания", en: "ANKEVEN — Fashion Campaign" },
    category: "fashion",
    orientation: "portrait",
    video: "/works/ankeven.mp4",
    poster: "/posters/ankeven.jpg",
    year: "2026",
  },
  {
    id: "bro-streetwear",
    title: { ru: "BRO — Streetwear", en: "BRO — Streetwear" },
    category: "fashion",
    orientation: "portrait",
    video: "/works/bro.mp4",
    poster: "/posters/bro.jpg",
    year: "2026",
  },
  {
    id: "platinum-timelapse",
    title: { ru: "PLATINUM — AI-ремонт", en: "PLATINUM — AI Transformation" },
    category: "real-estate",
    orientation: "portrait",
    video: "/works/platinum-timelapse.mp4",
    poster: "/posters/platinum-timelapse.jpg",
    year: "2026",
  },
  {
    id: "creative-reels",
    title: { ru: "CREATIVE — 3D / AI-монтаж", en: "CREATIVE — 3D / AI Montage" },
    category: "reels",
    orientation: "portrait",
    video: "/works/creative-reels.mp4",
    poster: "/posters/creative-reels.jpg",
    year: "2026",
  },
  {
    id: "tech-expert-reels",
    title: { ru: "TECH / F1 — Экспертный Reels", en: "TECH / F1 — Creator Reels" },
    category: "reels",
    orientation: "portrait",
    video: "/works/tech-expert-reels.mp4",
    poster: "/posters/tech-expert-reels.jpg",
    year: "2026",
  },
  {
    id: "metallist-story",
    title: { ru: "ЖК МЕТАЛЛИСТ — История переезда", en: "METALLIST — Lifestyle Story" },
    category: "real-estate",
    orientation: "portrait",
    video: "/works/metallist-story.mp4",
    poster: "/posters/metallist-story.jpg",
    year: "2026",
  },
  {
    id: "nexus-residence",
    title: { ru: "ЖК NEXUS — Бизнес-класс", en: "NEXUS — Business Residence" },
    category: "real-estate",
    orientation: "portrait",
    video: "/works/nexus-residence.mp4",
    poster: "/posters/nexus-residence.jpg",
    year: "2026",
  },
  {
    id: "zalive-residence",
    title: { ru: "ЖК ZALIVE — Презентация", en: "ZALIVE — Residence Presentation" },
    category: "real-estate",
    orientation: "portrait",
    video: "/works/zalive-residence.mp4",
    poster: "/posters/zalive-residence.jpg",
    year: "2026",
  },
  {
    id: "vfx-action-reel",
    title: { ru: "VFX — Экшн Reels", en: "VFX — Action Reel" },
    category: "products",
    orientation: "portrait",
    video: "/works/vfx-action-reel.mp4",
    poster: "/posters/vfx-action-reel.jpg",
    year: "2026",
  },
  {
    id: "newyear-commercial",
    title: { ru: "Новогодний ролик — ЛИСТ", en: "Holiday AI Commercial" },
    category: "products",
    orientation: "portrait",
    video: "/works/newyear-commercial.mp4",
    poster: "/posters/newyear-commercial.jpg",
    year: "2026",
  },
  {
    id: "expert-edit",
    title: { ru: "Экспертный монтаж Reels", en: "Expert Reels Editing" },
    category: "reels",
    orientation: "portrait",
    video: "/works/expert-edit.mp4",
    poster: "/posters/expert-edit.jpg",
    year: "2026",
  },
  {
    id: "interior-6lives",
    title: { ru: "6 жизней — одна планировка", en: "6 Lives — One Floorplan" },
    category: "real-estate",
    orientation: "portrait",
    video: "/works/interior-6lives.mp4",
    poster: "/posters/interior-6lives.jpg",
    year: "2026",
  },
  {
    id: "re-build-metallist",
    title: { ru: "ЖК МЕТАЛЛИСТ — Стройка", en: "METALLIST — Construction AI" },
    category: "real-estate",
    orientation: "portrait",
    video: "/works/re-build-metallist.mp4",
    poster: "/posters/re-build-metallist.jpg",
    year: "2026",
  },
  {
    id: "re-interior-styles",
    title: { ru: "Стили интерьера — AI-сравнение", en: "Interior Styles — AI Comparison" },
    category: "real-estate",
    orientation: "portrait",
    video: "/works/re-interior-styles.mp4",
    poster: "/posters/re-interior-styles.jpg",
    year: "2026",
  },
  {
    id: "re-build-dolgie",
    title: { ru: "ДОЛГИЕ ГОРЫ — Строительство", en: "DOLGIE GORY — Construction" },
    category: "real-estate",
    orientation: "portrait",
    video: "/works/re-build-dolgie.mp4",
    poster: "/posters/re-build-dolgie.jpg",
    year: "2026",
  },
  {
    id: "standup",
    title: { ru: "STANDUP — Онлайн-школа", en: "STANDUP — EdTech Reels" },
    category: "reels",
    orientation: "portrait",
    video: "/on3.mp4",
    poster: "/posters/on3.jpg",
    year: "2026",
  },
  {
    id: "proxygex",
    title: { ru: "PROXYGEX — Sci-Fi Reels", en: "PROXYGEX — Sci-Fi Reels" },
    category: "reels",
    orientation: "portrait",
    video: "/on4.mp4",
    poster: "/posters/on4.jpg",
    year: "2026",
  },
  {
    id: "macarun",
    title: { ru: "MACARUN — Анимация", en: "MACARUN — Animation" },
    category: "reels",
    orientation: "portrait",
    video: "/on1.mp4",
    poster: "/posters/on1.jpg",
    year: "2026",
  },
];

export function classifyUploadedCategory(text: string): Exclude<WorkCategory, "all"> {
  const lower = text.toLowerCase();
  if (/недвиж|жк|лист|метал|real estate|architect|архитект|строй|интерьер|ремонт|платинум|nexus|zalive/.test(lower)) return "real-estate";
  if (/fashion|показ|status|runway|мод|одежд|ankeven|bro/.test(lower)) return "fashion";
  if (/reel|рилс|школ|edtech|macarun|easycode|standup|proxygex|shorts|эксперт|creative/.test(lower)) return "reels";
  return "products";
}
