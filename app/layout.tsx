import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "./language-context";
import SiteChrome from "./site-chrome";
import HeroVideo from "./hero-video";
import HeroProximity from "./hero-proximity";
import PortfolioShowcase from "./portfolio-showcase";
import "./globals.css";
import "./production-header.css";
import "./production-logo-effect.css";
import "./hero-proximity.css";
import "./cinematic-flow.css";

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }
    : {}),
  title: {
    default: "GORSHENIN PRODUCTION — AI Commercials, Websites & Telegram Bots",
    template: "%s — GORSHENIN PRODUCTION",
  },
  description: "AI production, generative commercials, Reels channels, websites, web apps & Telegram bots — from idea to product by Vlad Gorshenin.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "GORSHENIN PRODUCTION",
    description: "Креативный ИИ-продакшн, Reels-каналы, сайты, веб-приложения и Telegram-боты — от идеи до продукта.",
    type: "website",
    images: [
      {
        url: "/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "GORSHENIN PRODUCTION — Creative AI Production & Digital Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GORSHENIN PRODUCTION",
    description: "Creative AI production, websites, web apps & Telegram bots — from idea to product.",
    images: ["/og-cover.jpg"],
  },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <LanguageProvider>
          <HeroVideo />
          <SiteChrome />
          <HeroProximity />
          {children}
          <PortfolioShowcase />
        </LanguageProvider>
      </body>
    </html>
  );
}
