import HeroVideo from './HeroVideo';
import { L } from './LanguageProvider';

const has = (v) => !!v && Object.keys(v).length > 0;

/* Hero: greyed-out video (or image) under the titles. Content: admin → Hero section. */
export default function Hero({ section }) {
  const poster = section.media?.url ?? '';
  return (
    <section className="hero position-relative d-flex align-items-center text-center text-white overflow-hidden bg-dark" id={section.anchor || undefined}>
      {section.video_url ? (
        <HeroVideo src={section.video_url} poster={poster} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        poster && <img src={poster} alt="" className="hero-video position-absolute top-0 start-0 w-100 h-100 object-fit-cover" />
      )}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"></div>
      <div className="container position-relative">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h1 className="display-4 fw-bold">
              <L v={section.title} />
            </h1>
            {has(section.subtitle) && (
              <p className="lead fw-light my-4">
                <L v={section.subtitle} />
              </p>
            )}
            {section.button_url && has(section.button_label) && (
              <a href={section.button_url} className="btn btn-primary btn-lg px-4">
                <L v={section.button_label} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
