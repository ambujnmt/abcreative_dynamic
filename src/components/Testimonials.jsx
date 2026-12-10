'use client';

import { useEffect, useRef } from 'react';
import { loadBootstrap } from '@/lib/bootstrap';
import { adaptTestimonials } from '@/lib/adapt';
import { L } from './LanguageProvider';

/* Testimonials: Bootstrap carousel, 2 per slide, auto-advances every 8 s.
   Quotes are client quotes and stay in their original language (as in the original site). */
export default function Testimonials({ section }) {
  const items = adaptTestimonials(section.data?.testimonials);
  const ref = useRef(null);

  // data-bs-ride only auto-starts on window "load"; Bootstrap JS loads after that here, so start it explicitly.
  useEffect(() => {
    let cancelled = false;
    loadBootstrap().then(({ Carousel }) => {
      if (!cancelled && ref.current) Carousel.getOrCreateInstance(ref.current);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const slides = [];
  for (let i = 0; i < items.length; i += 2) slides.push(items.slice(i, i + 2));

  return (
    <section className="py-5 bg-slate" id={section.anchor || undefined}>
      <div className="container py-lg-4">
        <div id="reviews" className="carousel slide" data-bs-ride="carousel" data-bs-interval="8000" ref={ref}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="display-6 fw-bold text-white mb-0">
              <L v={section.title} />
            </h2>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-light rounded-circle" data-bs-target="#reviews" data-bs-slide="prev" aria-label="Previous">
                &#8249;
              </button>
              <button className="btn btn-outline-light rounded-circle" data-bs-target="#reviews" data-bs-slide="next" aria-label="Next">
                &#8250;
              </button>
            </div>
          </div>
          <div className="carousel-inner">
            {slides.map((pair, i) => (
              <div className={`carousel-item${i === 0 ? ' active' : ''}`} key={pair[0].id}>
                <div className="row g-4">
                  {pair.map((r) => (
                    <div className="col-lg-6" key={r.id}>
                      <div className="card h-100 border-0 p-4">
                        <div className="d-flex align-items-center gap-3 mb-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={r.image} alt={r.name} width={64} height={64} className="rounded-circle" />
                          <div>
                            <strong className="d-block">{r.name}</strong>
                            <small className="text-secondary">{r.role}</small>
                          </div>
                        </div>
                        <p className="mb-0">{r.quote}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
