import { adaptServices } from '@/lib/adapt';
import { L } from './LanguageProvider';

/* What we do (all 4 on the Services page) */
export default function Services({ section }) {
  const services = adaptServices(section.data?.services);
  return (
    <section className="py-5 bg-body-tertiary" id={section.anchor || undefined}>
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
          {services.map((s) => (
            <div className="col-md-6 col-lg-3" key={s.id}>
              <a href={s.link} className="card h-100 border-0 shadow-sm text-decoration-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} className="card-img-top object-fit-cover" height={200} alt="" loading="lazy" />
                <div className="card-body">
                  <h3 className="h5 fw-semibold">
                    <L v={s.title} />
                  </h3>
                  <p className="small text-secondary">
                    <L v={s.description} />
                  </p>
                  <span className="small fw-semibold text-primary">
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
