import { L } from './LanguageProvider';

const has = (v) => !!v && Object.keys(v).length > 0;
const COLS = { 2: 'col-md-6', 3: 'col-md-6 col-lg-4', 4: 'col-md-6 col-lg-3' };

/* Grid of cards (same card style as the services) – features, team, offers … */
export default function Cards({ section }) {
  const light = section.settings?.background === 'light';
  const col = COLS[section.settings?.columns] || COLS[3];
  return (
    <section className={`py-5${light ? ' bg-body-tertiary' : ''}`} id={section.anchor || undefined}>
      <div className="container py-lg-4">
        {(has(section.title) || has(section.subtitle)) && (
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
        )}
        <div className="row g-4">
          {section.items.map((item) => {
            const Tag = item.link_url ? 'a' : 'div';
            return (
              <div className={col} key={item.id}>
                <Tag {...(item.link_url ? { href: item.link_url } : {})} className="card h-100 border-0 shadow-sm text-decoration-none">
                  {item.media && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.media.url} className="card-img-top object-fit-cover" height={200} alt={item.media.alt ?? ''} loading="lazy" />
                  )}
                  <div className="card-body">
                    <h3 className="h5 fw-semibold">
                      <L v={item.title} />
                    </h3>
                    {has(item.text) && (
                      <p className="small text-secondary mb-0">
                        <L v={item.text} />
                      </p>
                    )}
                  </div>
                </Tag>
              </div>
            );
          })}
        </div>
        {section.button_url && has(section.button_label) && (
          <div className="text-center mt-5">
            <a href={section.button_url} className="btn btn-primary px-4">
              <L v={section.button_label} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
