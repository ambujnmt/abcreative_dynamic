'use client';

/**
 * Vimeo helpers for the service pages (original main.js steps 5–7).
 * The Vimeo Player API is loaded once, only on pages that have a Vimeo video.
 */

let apiPromise = null;

export function loadVimeoApi() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.Vimeo) return Promise.resolve(window.Vimeo);
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = 'https://player.vimeo.com/api/player.js';
      s.async = true;
      s.onload = () => resolve(window.Vimeo || null);
      s.onerror = () => resolve(null); // no Vimeo: the still image simply stays visible
      document.head.appendChild(s);
    });
  }
  return apiPromise;
}

/** 1223340526 from "https://vimeo.com/1223340526", "https://player.vimeo.com/video/1223340526" or "1223340526". */
export function vimeoId(url) {
  if (!url) return null;
  const m = String(url).match(/(?:vimeo\.com\/(?:video\/)?)?(\d{5,})/);
  return m ? m[1] : null;
}

/**
 * Muted, looping Vimeo video without controls inside `box`. The box gets "is-playing"
 * only once the video really plays, so the still image stays visible while loading.
 */
export async function vimeoBackground(box, id) {
  if (!box || !id || box.querySelector('iframe')) return null;
  const Vimeo = await loadVimeoApi();
  if (!Vimeo || !box.isConnected || box.querySelector('iframe')) return null;
  const iframe = document.createElement('iframe');
  iframe.src = `https://player.vimeo.com/video/${id}?background=1&autoplay=1&loop=1&muted=1&dnt=1`;
  iframe.allow = 'autoplay; fullscreen; picture-in-picture';
  iframe.title = 'Video preview';
  iframe.setAttribute('tabindex', '-1');
  box.appendChild(iframe);
  const player = new Vimeo.Player(iframe);
  player.on('play', () => box.classList.add('is-playing'));
  return player;
}

/** Vimeo's own thumbnail, for clips without an image (original main.js step 7). */
export async function vimeoThumbnail(id) {
  try {
    const r = await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=640`);
    const d = await r.json();
    return d.thumbnail_url || null;
  } catch {
    return null;
  }
}
