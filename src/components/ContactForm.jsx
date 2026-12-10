'use client';

import { useEffect, useState } from 'react';
import { T, useLang } from './LanguageProvider';

/** Public URL of the Laravel API as seen by the visitor's browser. */
const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000').replace(/\/$/, '');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Frontend validation (runs after the browser's own `required` / `type="email"` checks). */
export function validateContact({ name = '', email = '', message = '' }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = true;
  if (!EMAIL_RE.test(email.trim())) errors.email = true;
  if (message.trim().length < 5) errors.message = true;
  return errors;
}

/**
 * Contact form – same markup as the original. Sends to the Laravel API (POST /api/v1/contact);
 * the message is stored in the database and shown in the admin panel under "Contact inquiries".
 * Without JavaScript the form posts directly to the API, which redirects back with ?contact=sent.
 */
export default function ContactForm() {
  const { lang } = useLang();
  const [status, setStatus] = useState('idle'); // idle | sending | success | invalid | error
  const [errors, setErrors] = useState({});

  // Result of a no-JS form post (the API redirected back with ?contact=…)
  useEffect(() => {
    const result = new URLSearchParams(window.location.search).get('contact');
    if (result === 'sent') setStatus('success');
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const found = validateContact(data);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus('invalid');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`${API_URL}/api/v1/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, locale: lang, source_url: window.location.href }),
      });
      if (res.ok) {
        form.reset();
        setStatus('success');
      } else if (res.status === 422) {
        const json = await res.json().catch(() => ({}));
        setErrors(Object.fromEntries(Object.keys(json.errors ?? {}).map((k) => [k, true])));
        setStatus('invalid');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  // Clear a field's error as soon as the visitor edits it.
  const onChange = (e) => {
    const { name } = e.target;
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
  };

  const field = (name) => `form-control${errors[name] ? ' is-invalid' : ''}`;
  const feedback = (name) =>
    errors[name] ? (
      <div className="invalid-feedback">
        <T k={`form.err.${name}`} />
      </div>
    ) : null;

  return (
    <form action={`${API_URL}/api/v1/contact`} method="post" className="bg-body-tertiary rounded-3 p-4 p-md-5" onSubmit={onSubmit} onChange={onChange}>
      <div className="mb-3">
        <label htmlFor="cName" className="form-label">
          <T k="form.name" />
        </label>
        <input type="text" className={field('name')} id="cName" name="name" required maxLength={100} autoComplete="name" />
        {feedback('name')}
      </div>
      <div className="mb-3">
        <label htmlFor="cEmail" className="form-label">
          <T k="form.email" />
        </label>
        <input type="email" className={field('email')} id="cEmail" name="email" required maxLength={254} autoComplete="email" />
        {feedback('email')}
      </div>
      <div className="mb-3">
        <label htmlFor="cMessage" className="form-label">
          <T k="form.message" />
        </label>
        <textarea className={field('message')} id="cMessage" name="message" rows={5} required maxLength={5000}></textarea>
        {feedback('message')}
      </div>
      {/* Spam trap: real visitors never fill this */}
      <input type="text" name="website" className="d-none" tabIndex={-1} autoComplete="off" />
      <button type="submit" className="btn btn-primary w-100 py-2" disabled={status === 'sending'}>
        <T k={status === 'sending' ? 'form.sending' : 'form.send'} />
      </button>
      {status === 'invalid' && (
        <div className="alert alert-warning mt-3 mb-0" role="alert">
          <T k="form.invalid" />
        </div>
      )}
      {status === 'success' && (
        <div className="alert alert-success mt-3 mb-0" role="status">
          <T k="form.success" />
        </div>
      )}
      {status === 'error' && (
        <div className="alert alert-danger mt-3 mb-0" role="alert">
          <T k="form.error" />
        </div>
      )}
    </form>
  );
}
