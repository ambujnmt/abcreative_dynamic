import ContactForm from './ContactForm';
import { L, T } from './LanguageProvider';

/* Contact section. Texts: admin → section "Contact"; e-mail/phone: Website settings; labels: Interface texts. */
export default function Contact({ section, settings }) {
  const { contact, socialLinks } = settings;
  return (
    <section className={section.settings?.background === 'tinted' ? 'py-5 service-contact-sec' : 'py-5'} id={section.anchor || undefined}>
      <div className="container py-lg-4">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-6">
            <h2 className="display-6 fw-bold mb-3">
              <L v={section.title} />
            </h2>
            <p className="text-secondary">
              <L v={section.subtitle} />
            </p>
            <ul className="list-unstyled mt-4 d-grid gap-2">
              <li>
                <strong>
                  <T k="contact.email" />
                </strong>{' '}
                <a href={`mailto:${contact.email}`} className="link-primary">
                  {contact.email}
                </a>
              </li>
              <li>
                <strong>
                  <T k="contact.phone" />
                </strong>
                {/* One text node, exactly like the original markup. A real number becomes a tel: link. */}
                {/^\+?[\d\s()-]{6,}$/.test(contact.phone) ? (
                  <>
                    {' '}
                    <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="link-primary">
                      {contact.phone}
                    </a>
                  </>
                ) : (
                  ` ${contact.phone}`
                )}
              </li>
              <li>
                <strong>
                  <T k="contact.location" />
                </strong>{' '}
                <span>
                  <T k="contact.nl" />
                </span>
              </li>
            </ul>
            <div className="d-flex flex-wrap gap-2 mt-4">
              {socialLinks.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
