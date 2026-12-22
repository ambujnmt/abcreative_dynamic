import Cards from './Cards';
import ClientLogos from './ClientLogos';
import Contact from './Contact';
import Hero from './Hero';
import ImageText from './ImageText';
import NextSteps from './NextSteps';
import PageBanner from './PageBanner';
import RichText from './RichText';
import ServiceDetail from './ServiceDetail';
import Services from './Services';
import SpecialisedServices from './SpecialisedServices';
import Testimonials from './Testimonials';
import WorkGallery from './WorkGallery';

/**
 * Section type (section_types.key in the database) → component.
 * A new section type = a row in section_types + a component registered here.
 */
const COMPONENTS = {
  hero: Hero,
  client_logos: ClientLogos,
  work_gallery: WorkGallery,
  services: Services,
  specialised_services: SpecialisedServices,
  next_steps: NextSteps,
  testimonials: Testimonials,
  contact: Contact,
  rich_text: RichText,
  image_text: ImageText,
  cards: Cards,
  page_banner: PageBanner,
  service_detail: ServiceDetail,
};

export default function SectionRenderer({ sections, settings }) {
  return sections.map((section) => {
    const Component = COMPONENTS[section.type];
    if (!Component) {
      if (process.env.NODE_ENV !== 'production') console.warn(`No component for section type "${section.type}"`);
      return null;
    }
    return <Component key={section.id} section={section} settings={settings} />;
  });
}
