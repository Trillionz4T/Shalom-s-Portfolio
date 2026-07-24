import { useRef } from "react";
import Marquee from "../components/Marquee";
import MagneticButton from "../components/MagneticButton";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ContactSummary = () => {
  const containerRef = useRef(null);
  const items = [
    "Innovation",
    "Precision",
    "Trust",
    "Collaboration",
    "Excellence",
  ];
  const items2 = [
    "contact us",
    "contact us",
    "contact us",
    "contact us",
    "contact us",
  ];

  useGSAP(() => {
    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        markers: false,
      },
    });
  }, []);
  return (
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16"
    >
      <Marquee items={items} />
      <div className="flex flex-col items-center gap-10">
        <div className="overflow-hidden font-light text-center contact-text-responsive">
          <p>
            " Let's design a <br />
            <span className="font-normal">memorable</span> &{" "}
            <span className="italic">inspiring</span> <br />
            space <span className="text-gold">together</span> "
          </p>
        </div>
        <MagneticButton to="/contact" className="border-black/30 text-black hover:border-black">
          Let's Talk
        </MagneticButton>
      </div>
      <Marquee
        items={items2}
        reverse={true}
        className="text-black bg-transparent border-y-2"
        iconClassName="stroke-gold stroke-2 text-primary"
        icon="material-symbols-light:square"
      />
    </section>
  );
};

export default ContactSummary;
