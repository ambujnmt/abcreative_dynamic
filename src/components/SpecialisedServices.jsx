import { adaptServices } from '@/lib/adapt';
import { L } from './LanguageProvider';

/* Specialised services (3 per row, links to the landing pages) */
export default function SpecialisedServices({ section }) {
  const items = adaptServices(section.data?.services);
  return (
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
              <span>
                <L v={section.subtitle} />
              </span>{' '}
              {section.button_url && (section.button_label?.en || section.button_label?.nl) ? (
                <a href={section.button_url} className="link-primary fw-semibold">
                  <L v={section.button_label} />
                </a>
              ) : null}
            </p>
          </div>
        </div>
        <div className="row g-4">
          {items.map((s) => (
            <div className="col-md-6 col-lg-4" key={s.id}>
              <a href={s.link} className="card h-100 border-0 shadow-sm text-decoration-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} className="card-img-top object-fit-cover" height={220} alt="" loading="lazy" />
                <div className="card-body">
                  <h3 className="h5 fw-semibold">
                    <L v={s.title} />
                  </h3>
                  <p className="small text-secondary">
                    <L v={s.description} />
                  </p>
                  <span className="btn btn-primary btn-sm">
                    <L v={section.secondary_label} />
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
