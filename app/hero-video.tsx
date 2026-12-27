"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./hero-video.module.css";

export default function HeroVideo() {
  const pathname = usePathname();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    let isVisible = true;
    const syncPlayback = () => {
      const shouldPlay = !document.hidden && isVisible;
      if (shouldPlay) {
        if (video.paused) void video.play().catch(() => undefined);
      } else if (!video.paused) {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncPlayback();
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(video);
    syncPlayback();
    video.addEventListener("canplay", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  if (pathname !== "/") return null;

  return (
    <div className={styles.videoShell} aria-hidden="true">
      <video
        ref={videoRef}
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        onEnded={(event) => {
          event.currentTarget.currentTime = 0;
          event.currentTarget.play().catch(() => undefined);
        }}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      <div className={styles.scrim} />
    </div>
  );
}
