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
  { id: "products", label: { ru: "Продукты / Бренды", en: "Products / Brands" } },
];

export const STATIC_WORKS: WorkItem[] = [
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
    id: "architecture",
    title: { ru: "АРХИТЕКТУРА", en: "ARCHITECTURE" },
    category: "real-estate",
    orientation: "landscape",
    video: "/pro4.mp4",
    poster: "/posters/pro4.jpg",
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
    id: "macarun",
    title: { ru: "MACARUN", en: "MACARUN" },
    category: "reels",
    orientation: "portrait",
    video: "/on1.mp4",
    poster: "/posters/on1.jpg",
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
  if (/недвиж|жк|лист|метал|real estate|architect|архитект/.test(lower)) return "real-estate";
  if (/fashion|показ|status|runway|мод|одежд/.test(lower)) return "fashion";
  if (/reel|рилс|школ|edtech|macarun|easycode|standup|proxygex|shorts|вертикал/.test(lower)) return "reels";
  return "products";
}
