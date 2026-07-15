"use client";

import { useEffect, useRef } from "react";

const MAX_PLAYBACK_SECONDS = 5;

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const stopAtCap = () => {
      if (video.currentTime >= MAX_PLAYBACK_SECONDS) {
        video.pause();
        video.currentTime = MAX_PLAYBACK_SECONDS;
      }
    };

    video.addEventListener("timeupdate", stopAtCap);
    video.play().catch(() => {
      // Autoplay can be blocked before user interaction; the poster/last
      // frame still renders, so the section never looks broken.
    });

    return () => video.removeEventListener("timeupdate", stopAtCap);
  }, []);

  return (
    <div className="relative aspect-square w-full max-w-[560px] overflow-hidden ">
      <video
        ref={videoRef}
        src="/videos/final_animation.webm"
        className="pointer-events-none h-full w-full select-none object-contain"
        autoPlay
        muted
        playsInline
        disablePictureInPicture
        controlsList="nofullscreen nodownload noremoteplayback noplaybackrate"
        preload="auto"
        aria-label="Signature latte art being poured"
        onContextMenu={(event) => event.preventDefault()}
      />
    </div>
  );
}
