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
  { id: "reels", label: { ru: "Reels / Онлайн-школы", en: "Reels / EdTech" } },
  { id: "products", label: { ru: "Бренды / AI-шоу", en: "Brands / AI Shows" } },
];

export const STATIC_WORKS: WorkItem[] = [
  // ── 16:9 Commercials & Flagship Films ──
  {
    id: "list",
    title: { ru: "ЛИСТ", en: "LIST" },
    category: "real-estate",
    orientation: "landscape",
    video: "/pro1.mp4",
    poster: "/posters/pro1.jpg",
    year: "2026",
  },
  {
    id: "metallist",
    title: { ru: "МЕТАЛЛИСТ", en: "METALLIST" },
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
    id: "re-commercial",
    title: { ru: "КЛЮЧИ ОТ ДОМА — ИИ-реклама", en: "KEYS TO HOME — AI Commercial" },
    category: "real-estate",
    orientation: "landscape",
    video: "/works/re-commercial.mp4",
    poster: "/posters/re-commercial.jpg",
    year: "2026",
  },
  {
    id: "architecture",
    title: { ru: "АРХИТЕКТУРА", en: "ARCHITECTURE" },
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
    title: { ru: "НОВЫЙ РАЙОН", en: "NEW DISTRICT" },
    category: "real-estate",
    orientation: "landscape",
    video: "/pro3.mp4",
    poster: "/posters/pro3.jpg",
    year: "2025",
  },

  // ── 9:16 Fashion, AI Series, VFX & Reels ──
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
    id: "pontalogia",
    title: { ru: "ПОНТАЛОГИЯ — AI-сериал", en: "PONTALOGIYA — AI Series" },
    category: "products",
    orientation: "portrait",
    video: "/works/pontalogia.mp4",
    poster: "/posters/pontalogia.jpg",
    year: "2026",
  },
  {
    id: "nanobanana",
    title: { ru: "NANO BANANA — VFX Reels", en: "NANO BANANA — VFX Reels" },
    category: "products",
    orientation: "portrait",
    video: "/works/nanobanana.mp4",
    poster: "/posters/nanobanana.jpg",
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
    id: "easycode",
    title: { ru: "EASYCODE", en: "EASYCODE" },
    category: "reels",
    orientation: "portrait",
    video: "/on2.mp4",
    poster: "/posters/on2.jpg",
    year: "2026",
  },
  {
    id: "macarun",
    title: { ru: "MACARUN", en: "MACARUN" },
    category: "reels",
    orientation: "portrait",
    video: "/on1.mp4",
    poster: "/posters/on1.jpg",
    year: "2026",
  },
  {
    id: "standup",
    title: { ru: "STANDUP", en: "STANDUP" },
    category: "reels",
    orientation: "portrait",
    video: "/on3.mp4",
    poster: "/posters/on3.jpg",
    year: "2026",
  },
  {
    id: "proxygex",
    title: { ru: "PROXYGEX", en: "PROXYGEX" },
    category: "reels",
    orientation: "portrait",
    video: "/on4.mp4",
    poster: "/posters/on4.jpg",
    year: "2026",
  },
];

export function classifyUploadedCategory(text: string): Exclude<WorkCategory, "all"> {
  const lower = text.toLowerCase();
  if (/недвиж|жк|лист|метал|real estate|architect|архитект|строй|интерьер|ремонт/.test(lower)) return "real-estate";
  if (/fashion|показ|status|runway|мод|одежд|ankeven|bro/.test(lower)) return "fashion";
  if (/reel|рилс|школ|edtech|macarun|easycode|standup|proxygex|shorts|эксперт/.test(lower)) return "reels";
  return "products";
}
