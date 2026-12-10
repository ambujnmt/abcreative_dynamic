'use client';

import { useEffect, useRef } from 'react';
import { adaptClients } from '@/lib/adapt';
import { useLang } from './LanguageProvider';

/* Client logos: scroll slowly left, then right (original main.js step 4) */
export default function ClientLogos({ section }) {
  const { l } = useLang();
  const clients = adaptClients(section.data?.clients);
  const sliderRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const track = trackRef.current;
    if (!slider || !track) return;

    const setLogoScroll = () => {
      const distance = Math.max(0, track.scrollWidth - slider.clientWidth);
      track.style.setProperty('--logo-distance', `${distance}px`);
      track.style.setProperty('--logo-time', `${Math.max(12, Math.round(distance / 30))}s`);
    };

    setLogoScroll();
    // Logo images change the track width once loaded.
    const imgs = Array.from(track.querySelectorAll('img'));
    imgs.forEach((img) => img.addEventListener('load', setLogoScroll));
    window.addEventListener('load', setLogoScroll);
    window.addEventListener('resize', setLogoScroll);
    return () => {
      imgs.forEach((img) => img.removeEventListener('load', setLogoScroll));
      window.removeEventListener('load', setLogoScroll);
      window.removeEventListener('resize', setLogoScroll);
    };
  }, [section]);

  return (
    <section className="bg-slate py-4" aria-label={l(section.title) || undefined} id={section.anchor || undefined}>
      <div className="logo-slider overflow-hidden" ref={sliderRef}>
        <div className="logo-track d-flex gap-3 px-4" ref={trackRef}>
          {clients.map((c) => (
            <div key={c.id} className="bg-white rounded-3 p-2 d-flex align-items-center justify-content-center logo-box">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.logo} alt={c.name} className="img-fluid" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
