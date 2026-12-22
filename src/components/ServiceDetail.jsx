'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { loadBootstrap } from '@/lib/bootstrap';
import { loadVimeoApi, vimeoBackground, vimeoId, vimeoThumbnail } from '@/lib/vimeo';
import { L, T, useLang } from './LanguageProvider';

/* Rich text from the admin → the original markup: block titles <h3 class="h5 fw-bold">, paragraphs <p class="text-secondary mb-4">. */
function serviceHtml(html) {
  return (html || '')
    .replace(/<h3>/g, '<h3 class="h5 fw-bold">')
    .replace(/<p>/g, '<p class="text-secondary mb-4">');
}

function Clip({ clip, index, onOpen }) {
  const id = vimeoId(clip.link_url);
  const boxRef = useRef(null);
  const [thumb, setThumb] = useState(clip.media?.url || '');
  const { l } = useLang();

  // No image chosen in the admin: Vimeo's own thumbnail (as the original main.js)
  useEffect(() => {
    if (thumb || !id) return;
    let alive = true;
    vimeoThumbnail(id).then((url) => alive && url && setThumb(url));
    return () => {
      alive = false;
    };
  }, [id, thumb]);

  // Play on mouse-over (desktop), stop when the mouse leaves
  const enter = () => vimeoBackground(boxRef.current, id);
  const leave = () => {
    if (!boxRef.current) return;
    boxRef.current.innerHTML = '';
    boxRef.current.classList.remove('is-playing');
  };

  return (
    <button
      type="button"
      className="clip btn p-0 border-0 w-100 text-start"
      data-vimeo={id || undefined}
      data-title={l(clip.text) || l(clip.title)}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onClick={() => onOpen(index)}
    >
      <span className="ratio ratio-16x9 d-block rounded-3 overflow-hidden bg-secondary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb || undefined} alt={clip.media?.alt || ''} className="object-fit-cover" loading="lazy" />
        <span className="clip-preview" ref={boxRef}></span>
      </span>
      <span className="d-flex align-items-center gap-2 small mt-2">
        <span className="badge rounded-pill text-bg-primary">&#9654;</span>
        <L v={clip.title} />
      </span>
    </button>
  );
}

/**
 * Service page body: text with sub-headings, closing line, button and a column of video clips
 * (play on mouse-over, pop-up player on click). Admin: page → section "Service text + video clips".
 */
export default function ServiceDetail({ section }) {
  const { l } = useLang();
  const clips = section.items.filter((c) => vimeoId(c.link_url));
  const modalRef = useRef(null);
  const playerRef = useRef(null);
  const [current, setCurrent] = useState(null);
  const hasBody = Boolean(l(section.body));
  const hasClosing = Boolean(l(section.secondary_label));
  const hasButton = Boolean(l(section.button_label) && section.button_url);

  const open = useCallback(
    async (index) => {
      const i = ((index % clips.length) + clips.length) % clips.length;
      setCurrent(i);
      const { Modal } = await loadBootstrap();
      Modal.getOrCreateInstance(modalRef.current).show();
    },
    [clips.length],
  );

  // Load the full player for the current clip; if the browser blocks sound, play muted (viewer can unmute)
  useEffect(() => {
    if (current === null || !playerRef.current) return;
    const clip = clips[current];
    const title = l(clip.text) || l(clip.title);
    playerRef.current.innerHTML =
      `<iframe src="https://player.vimeo.com/video/${vimeoId(clip.link_url)}?autoplay=1&title=0&byline=0&portrait=0&playsinline=1"` +
      ` allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${title.replace(/"/g, '&quot;')}"></iframe>`;
    loadVimeoApi().then((Vimeo) => {
      const iframe = playerRef.current?.querySelector('iframe');
      if (!Vimeo || !iframe) return;
      const player = new Vimeo.Player(iframe);
      player.play().catch(() => player.setMuted(true).then(() => player.play()).catch(() => {}));
    });
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = modalRef.current;
    if (!el) return undefined;
    const stop = () => {
      if (playerRef.current) playerRef.current.innerHTML = ''; // stops the video
      setCurrent(null);
    };
    const keys = (e) => {
      if (!el.classList.contains('show')) return;
      if (e.key === 'ArrowLeft') setCurrent((c) => (c === null ? c : (c - 1 + clips.length) % clips.length));
      if (e.key === 'ArrowRight') setCurrent((c) => (c === null ? c : (c + 1) % clips.length));
    };
    el.addEventListener('hidden.bs.modal', stop);
    document.addEventListener('keydown', keys);
    return () => {
      el.removeEventListener('hidden.bs.modal', stop);
      document.removeEventListener('keydown', keys);
    };
  }, [clips.length]);

  const caption = current === null ? '' : `${l(clips[current].text) || l(clips[current].title)}  (${current + 1} / ${clips.length})`;

  return (
    <>
      <section className="py-5" id={section.anchor || undefined}>
        <div className="container py-lg-4">
          <div className="row">
            <div className={clips.length ? 'col-lg-8' : 'col-12'}>
              <h2 className="display-6 fw-bold mb-1">
                <L v={section.title} />
              </h2>
              {l(section.subtitle) ? (
                <p className="lead mb-5">
                  <L v={section.subtitle} />
                </p>
              ) : null}
              {hasBody && <div dangerouslySetInnerHTML={{ __html: serviceHtml(l(section.body)) }} />}
              {hasClosing && (
                <p className="h5 fw-bold mb-4">
                  <L v={section.secondary_label} />
                </p>
              )}
              {hasButton && (
                <a href={section.button_url} className="btn btn-primary btn-lg px-4">
                  <L v={section.button_label} />
                </a>
              )}
            </div>

            {clips.length > 0 && (
              <div className="col-lg-4 mt-5 mt-lg-0">
                <div className="video-clips-col4">
                  <h2 className="h6 text-uppercase mb-4">
                    <T k="service.clips" />
                  </h2>
                  {clips.map((clip, i) => (
                    <div className="video-col1 mb-4" key={clip.id}>
                      <Clip clip={clip} index={i} onOpen={open} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Video pop-up (Bootstrap modal) */}
      <div className="modal fade" id={`clipModal-${section.id}`} tabIndex={-1} aria-hidden="true" ref={modalRef}>
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content bg-transparent border-0">
            <div className="text-end mb-2">
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="ratio ratio-16x9" ref={playerRef}></div>
            <div className="d-flex justify-content-between align-items-center gap-3 mt-3">
              <button className="btn btn-outline-light rounded-circle" aria-label="Previous" onClick={() => current !== null && open(current - 1)}>
                &#8249;
              </button>
              <p className="text-white small mb-0">{caption}</p>
              <button className="btn btn-outline-light rounded-circle" aria-label="Next" onClick={() => current !== null && open(current + 1)}>
                &#8250;
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
