import RichHtml from './RichHtml';
import { L } from './LanguageProvider';

const has = (v) => !!v && Object.keys(v).length > 0;

/* Image beside text – for new pages (e.g. About us). */
export default function ImageText({ section }) {
  const right = section.settings?.image_position === 'right';
  const light = section.settings?.background === 'light';
  return (
    <section className={`py-5${light ? ' bg-body-tertiary' : ''}`} id={section.anchor || undefined}>
      <div className="container py-lg-4">
        <div className="row align-items-center g-4 g-lg-5">
          <div className={`col-lg-6${right ? ' order-lg-2' : ''}`}>
            {section.media && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={section.media.url} alt={section.media.alt ?? ''} className="img-fluid rounded-3 shadow-sm" width={section.media.width ?? undefined} height={section.media.height ?? undefined} loading="lazy" />
            )}
          </div>
          <div className="col-lg-6">
            {has(section.title) && (
              <h2 className="display-6 fw-bold mb-3">
                <L v={section.title} />
              </h2>
            )}
            {has(section.subtitle) && (
              <p className="text-secondary">
                <L v={section.subtitle} />
              </p>
            )}
            {has(section.body) && <RichHtml html={section.body} />}
            {section.button_url && has(section.button_label) && (
              <a href={section.button_url} className="btn btn-primary px-4 mt-2">
                <L v={section.button_label} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
