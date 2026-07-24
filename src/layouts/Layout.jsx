import { Outlet, useLocation } from "react-router-dom";
import ReactLenis from "lenis/react";
import Navbar from "../sections/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

// Each route's content is keyed by pathname so it fully remounts on
// navigation. That gives every page a clean slate for its own GSAP/
// ScrollTrigger entrance animations instead of fighting stale ones
// left over from the previous page.
const Layout = () => {
  const location = useLocation();

  return (
    <ReactLenis
      root
      className="relative w-screen min-h-screen overflow-x-hidden"
    >
      <ScrollToTop />
      <Navbar />
      <main key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
    </ReactLenis>
  );
};

export default Layout;
