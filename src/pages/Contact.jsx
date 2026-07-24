import Contact from "../sections/Contact";
import { usePageTitle } from "../hooks/usePageTitle";

const ContactPage = () => {
  usePageTitle("Contact");
  return <Contact />;
};

export default ContactPage;
