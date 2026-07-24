import Hero from "../sections/Hero";
import ServiceSummary from "../sections/ServiceSummary";
import Services from "../sections/Services";
import About from "../sections/About";
import Works from "../sections/Works";
import ContactSummary from "../sections/ContactSummary";
import { usePageTitle } from "../hooks/usePageTitle";

const Home = () => {
  usePageTitle(null);
  return (
    <>
      <Hero />
      <ServiceSummary />
      <Services limit={2} ctaTo="/services" ctaLabel="Explore All Services" />
      <About />
      <Works limit={3} ctaTo="/work" ctaLabel="View All Work" />
      <ContactSummary />
    </>
  );
};

export default Home;
