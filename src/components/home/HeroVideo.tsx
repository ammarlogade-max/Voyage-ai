"use client";

import { useEffect, useRef, useState } from "react";

// ────────────────────────────────────────────────────────────────────────
// HERO VIDEO — 30-second cinematic clip, native loop.
//
// Unlike the earlier ~2.3s test clip (which needed a forward+reverse
// ping-pong to hide the restart), this footage is a full 30-second
// continuous shot — long enough that a native loop restart is not a
// jarring jump the way it was on a 2-second clip. Per instruction, the
// intended behavior is simply: play through once, then rerun from the
// start every ~30 seconds — a plain `loop` attribute does exactly that.
//
// Poster image shows immediately; video cross-fades in once it reports it
// can play; on any error, the poster stays up permanently.
// ────────────────────────────────────────────────────────────────────────

export function HeroVideo() {
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const startVideo = () => {
      void video.play().catch(() => {
        // The poster remains visible when the browser blocks autoplay.
      });
    };

    startVideo();
    video.addEventListener("loadedmetadata", startVideo);
    return () => video.removeEventListener("loadedmetadata", startVideo);
  }, []);

  if (reducedMotion || videoFailed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/images/hero-poster.jpg"
        alt="Bulk carrier vessel arriving at port at sunset"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
      />
    );
  }

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-poster.jpg"
        alt="Bulk carrier vessel arriving at port at sunset"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center] transition-opacity duration-700 md:object-center"
        style={{ opacity: videoReady ? 0 : 1 }}
      />

      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
        onCanPlay={() => setVideoReady(true)}
        onError={() => setVideoFailed(true)}
        className="absolute inset-0 h-full w-full object-cover object-[65%_center] transition-opacity duration-700 md:object-center"
        style={{ opacity: 1 }}
      >
        <source src="/video/hero.webm" type="video/webm" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
    </>
  );
}
