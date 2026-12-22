'use client';

import { useEffect, useRef } from 'react';
import { vimeoBackground, vimeoId } from '@/lib/vimeo';
import { L } from './LanguageProvider';

/**
 * Top block of an inner page: still image, Vimeo (or MP4) background video, greyed out, title on top.
 * Admin: page → section "Page banner" (image upload or image URL, video link, heading, subtitle).
 */
export default function PageBanner({ section }) {
  const boxRef = useRef(null);
  const video = section.video_url || '';
  const vid = vimeoId(video);
  const isMp4 = !vid && /\.(mp4|webm)(\?|$)/i.test(video);

  useEffect(() => {
    if (!vid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    vimeoBackground(boxRef.current, vid);
  }, [vid]);

  return (
    <section className="hero-page position-relative d-flex align-items-end text-white overflow-hidden bg-dark" id={section.anchor || undefined}>
      {section.media?.url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={section.media.url} alt={section.media.alt || ''} className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover hero-video" />
      )}
      {vid && <div className="hero-vimeo hero-video" data-vimeo={vid} ref={boxRef}></div>}
      {isMp4 && (
        <video
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover hero-video"
          src={video}
          poster={section.media?.url || undefined}
          autoPlay
          muted
          loop
          playsInline
        />
      )}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"></div>
      <div className="container position-relative py-5 mb-lg-4">
        <h1 className="display-4 fw-bold mb-2">
          <L v={section.title} />
        </h1>
        {section.subtitle?.en || section.subtitle?.nl ? (
          <p className="lead fw-light mb-0">
            <L v={section.subtitle} />
          </p>
        ) : null}
      </div>
    </section>
  );
}
