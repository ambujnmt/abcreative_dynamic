import RichHtml from './RichHtml';
import { L } from './LanguageProvider';

const has = (v) => !!v && Object.keys(v).length > 0;

/* Text section for new pages – heading, intro, formatted text, optional button. Same classes as the homepage. */
export default function RichText({ section }) {
  const light = section.settings?.background === 'light';
  return (
    <section className={`py-5${light ? ' bg-body-tertiary' : ''}`} id={section.anchor || undefined}>
      <div className="container py-lg-4">
        <div className="row justify-content-center">
          <div className="col-lg-9">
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
            {has(section.body) && <RichHtml html={section.body} className="mt-4" />}
            {section.button_url && has(section.button_label) && (
              <a href={section.button_url} className="btn btn-primary px-4 mt-3">
                <L v={section.button_label} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
