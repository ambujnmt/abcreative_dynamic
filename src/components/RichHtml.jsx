'use client';

import { useLang } from './LanguageProvider';

/* Formatted text from the admin editor (HTML is sanitised by Laravel before it is stored). */
export default function RichHtml({ html, className = '' }) {
  const { l } = useLang();
  return <div className={`rich-text ${className}`.trim()} dangerouslySetInnerHTML={{ __html: l(html) }} />;
}
