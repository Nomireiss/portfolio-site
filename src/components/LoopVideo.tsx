"use client";

import { useEffect, useRef } from "react";

type Props = { src: string; poster: string; label: string; className?: string };

/**
 * Silent looping footage. Plays by itself while on screen and pauses off screen, so the file only
 * downloads once someone gets near it. Under reduced motion it stays on the poster frame.
 */
export default function LoopVideo({ src, poster, label, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    video.muted = true; // browsers only allow autoplay when muted
    const update = () => {
      // play() rejects if the browser blocks it or we pause mid-load; the poster stays up, which is fine
      if (near && !motion.matches) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; update(); }, { rootMargin: "200px 0px" });
    io.observe(video);
    motion.addEventListener("change", update);
    return () => {
      io.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="none"
      className={className}
      style={{ display: "block", width: "100%", objectFit: "cover", borderRadius: 4 }}
    />
  );
}
