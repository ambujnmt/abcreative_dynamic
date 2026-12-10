'use client';

import { useEffect, useRef } from 'react';

/**
 * Background video. React does not write the `muted` attribute into server HTML,
 * and browsers only autoplay muted video – so mute + play explicitly after hydration.
 */
export default function HeroVideo({ src, poster }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      /* autoplay refused (e.g. data-saver) – the poster stays visible, as in the original */
    });
  }, [src]);

  return (
    <video
      ref={ref}
      className="hero-video position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
