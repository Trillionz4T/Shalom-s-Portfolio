import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const StatCounter = ({ value, suffix = "", label }) => {
  const numRef = useRef(null);

  useGSAP(() => {
    const counter = { val: 0 };
    gsap.to(counter, {
      val: value,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: numRef.current, start: "top 85%" },
      onUpdate: () => {
        if (numRef.current) {
          numRef.current.textContent = Math.floor(counter.val) + suffix;
        }
      },
    });
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <span
        ref={numRef}
        className="text-4xl font-light md:text-5xl lg:text-6xl text-gold"
      >
        0{suffix}
      </span>
      <span className="text-xs tracking-widest uppercase text-white/50">
        {label}
      </span>
    </div>
  );
};

export default StatCounter;
