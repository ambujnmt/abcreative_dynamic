import { L } from './LanguageProvider';

/* Next steps: numbered steps + button. Content: admin → Pages → section "Next steps" (steps = items). */
export default function NextSteps({ section }) {
  return (
    <section className="py-5 bg-body-tertiary" id={section.anchor || undefined}>
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-3">
            <h2 className="display-6 fw-bold mb-0">
              <L v={section.title} />
            </h2>
          </div>
          <div className="col-lg-7">
            <div className="row g-4">
              {section.items.map((step, i) => (
                <div className="col-sm-4" key={step.id}>
                  <span className="btn btn-primary rounded-circle step">{i + 1}</span>
                  <p className="fw-semibold mt-2 mb-0">
                    <L v={step.title} />
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-2 text-lg-end">
            {section.button_url && (
              <a href={section.button_url} className="btn btn-primary px-4">
                <L v={section.button_label} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
