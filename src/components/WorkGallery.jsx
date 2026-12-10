'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { loadBootstrap } from '@/lib/bootstrap';
import { adaptCategories, adaptProjects } from '@/lib/adapt';
import { L, useLang } from './LanguageProvider';

/* Our work: filter + Show more + lightbox (original main.js steps 2 and 3) */
export default function WorkGallery({ section }) {
  const { l } = useLang();
  const PAGE_SIZE = section.settings?.page_size || 9; // admin: section option "Items before Show more"
  const projects = useMemo(() => adaptProjects(section.data?.projects), [section]);
  const categories = useMemo(() => adaptCategories(section.data?.categories), [section]);
  const [category, setCategory] = useState('all');
  const [shown, setShown] = useState(PAGE_SIZE);
  const [current, setCurrent] = useState(null); // index in `visible`, null = lightbox empty
  const modalRef = useRef(null);

  const catById = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories]);
  const filtered = useMemo(() => projects.filter((p) => category === 'all' || p.category === category), [projects, category]);
  const visible = filtered.slice(0, shown);
  const visibleIds = new Set(visible.map((p) => p.id));

  const selectCategory = (id) => {
    setCategory(id);
    setShown(PAGE_SIZE);
  };

  /* ---------- Lightbox ---------- */
  const show = useCallback((index) => setCurrent(((index % visible.length) + visible.length) % visible.length), [visible.length]);

  const openLightbox = async (e, project) => {
    e.preventDefault();
    show(visible.findIndex((p) => p.id === project.id));
    const { Modal } = await loadBootstrap();
    if (modalRef.current) Modal.getOrCreateInstance(modalRef.current).show();
  };

  // Empty the lightbox when it closes – this stops a playing video.
  useEffect(() => {
    const el = modalRef.current;
    if (!el) return;
    const onHidden = () => setCurrent(null);
    el.addEventListener('hidden.bs.modal', onHidden);
    return () => el.removeEventListener('hidden.bs.modal', onHidden);
  }, []);

  // ← / → keys while the lightbox is open.
  useEffect(() => {
    const onKey = (e) => {
      if (!modalRef.current?.classList.contains('show') || current === null) return;
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [current, show]);

  const item = current !== null ? visible[current] : null;
  const itemTitle = item ? l(item.title) : '';

  return (
    <>
      <section className="py-5" id={section.anchor || undefined}>
        <div className="container py-lg-4">
          <div className="row align-items-end g-3 mb-4">
            <div className="col-md-6">
              <h2 className="display-6 fw-bold mb-0">
                <L v={section.title} />
              </h2>
            </div>
            <div className="col-md-6">
              <p className="text-secondary mb-0">
                <L v={section.subtitle} />
              </p>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2 mb-4" id="workFilters">
            {[{ id: 'all', label: null }, ...categories].map((c) => (
              <button
                key={c.id}
                className={`btn btn-outline-dark rounded-pill px-3${category === c.id ? ' active' : ''}`}
                data-filter={c.id}
                onClick={() => selectCategory(c.id)}
              >
                {c.label ? <L v={c.label} /> : <L v={section.secondary_label} />}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {projects.map((p) => (
              <div
                key={p.id}
                className={`col-md-6 col-lg-4 work-item${visibleIds.has(p.id) ? '' : ' d-none'}`}
                data-category={p.category}
                data-vimeo={p.vimeoId ?? undefined}
              >
                <a
                  href={p.image}
                  className="d-block position-relative ratio ratio-16x9 rounded-3 overflow-hidden bg-secondary-subtle work-link"
                  onClick={(e) => openLightbox(e, p)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.alt} className="object-fit-cover" loading="lazy" />
                  <span className="badge text-bg-dark position-absolute top-0 start-0 m-2 h-auto w-auto">
                    {catById[p.category] ? <L v={catById[p.category].label} /> : p.category}
                  </span>
                  {p.vimeoId && (
                    <span className="position-absolute top-50 start-50 translate-middle btn btn-primary rounded-circle play-btn">
                      &#9654;
                    </span>
                  )}
                </a>
                <h3 className="h6 fw-semibold mt-3 mb-1">
                  <L v={p.title} />
                </h3>
                <p className="small text-secondary mb-0">
                  <L v={p.description} />
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <button
              className={`btn btn-outline-dark rounded-pill px-4${filtered.length <= shown ? ' d-none' : ''}`}
              id="workMore"
              onClick={() => setShown((s) => s + PAGE_SIZE)}
            >
              <L v={section.button_label} />
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox (Bootstrap modal) */}
      <div className="modal fade" id="lightbox" tabIndex={-1} aria-hidden="true" ref={modalRef}>
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content bg-transparent border-0">
            <div className="text-end mb-2">
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div id="lbMedia">
              {item &&
                (item.vimeoId ? (
                  <div className="ratio ratio-16x9">
                    <iframe
                      key={item.id}
                      src={`https://player.vimeo.com/video/${item.vimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      title={itemTitle}
                    ></iframe>
                  </div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={item.id} src={item.image} className="img-fluid rounded-3 mx-auto d-block" alt={itemTitle} />
                ))}
            </div>
            <div className="d-flex justify-content-between align-items-center gap-3 mt-3">
              <button
                className="btn btn-outline-light rounded-circle"
                id="lbPrev"
                aria-label="Previous"
                onClick={() => current !== null && show(current - 1)}
              >
                &#8249;
              </button>
              <p className="text-white small mb-0" id="lbCaption">
                {item ? `${itemTitle} – ${l(item.description)}  (${current + 1} / ${visible.length})` : ''}
              </p>
              <button
                className="btn btn-outline-light rounded-circle"
                id="lbNext"
                aria-label="Next"
                onClick={() => current !== null && show(current + 1)}
              >
                &#8250;
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
