import MagneticButton from "../components/MagneticButton";
import { usePageTitle } from "../hooks/usePageTitle";

const NotFound = () => {
  usePageTitle("Page Not Found");
  return (
    <section className="flex flex-col items-center justify-center min-h-screen gap-8 px-10 text-center bg-black text-white">
      <p className="text-sm font-light tracking-widest uppercase text-white/50">
        Error 404
      </p>
      <h1 className="font-light uppercase banner-text-responsive">
        Off The Blueprint
      </h1>
      <p className="max-w-md text-lg font-light text-white/60">
        The page you're looking for doesn't exist, or has moved.
      </p>
      <MagneticButton to="/" className="text-white border-white/30 hover:border-white">
        Back to Home
      </MagneticButton>
    </section>
  );
};

export default NotFound;
