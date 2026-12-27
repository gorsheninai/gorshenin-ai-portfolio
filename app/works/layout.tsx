import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Works — AI Commercials & Reels",
  description: "Selected AI commercials, Reels production, Real Estate, Fashion and Brand videos by Vlad Gorshenin.",
  alternates: {
    canonical: "/works",
  },
};

export default function WorksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
