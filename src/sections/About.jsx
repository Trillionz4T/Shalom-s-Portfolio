import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import MagneticButton from "../components/MagneticButton";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const About = () => {
  const text = `Design with intention
    I read a site before I draw a line
    and test every idea against how it will be built`;
  const aboutText = `I'm an architect based in Nairobi, working across residential, civic, and cultural projects throughout East Africa.
My practice is built on a simple premise: a building should solve its site's real problems — light, climate, movement, budget — before it tries to be beautiful.`;
  const imgRef = useRef(null);
  useGSAP(() => {
    gsap.to("#about", {
      scale: 0.95,
      scrollTrigger: {
        trigger: "#about",
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    gsap.set(imgRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
    });
    gsap.to(imgRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: { trigger: imgRef.current },
    });
  });
  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl">
      <AnimatedHeaderSection
        subTitle={"Design with intention, Built to endure"}
        title={"About"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <div className="flex flex-col items-center justify-between gap-16 px-10 pb-16 lg:flex-row">
        <img
          ref={imgRef}
          src="images/man.jpg"
          alt="Shalom Kiriinya"
          className="w-md rounded-3xl"
        />
        <div className="flex flex-col w-full gap-10">
          <AnimatedTextLines
            text={aboutText}
            className={
              "w-full text-xl font-light leading-relaxed tracking-wide text-white/60 md:text-2xl lg:text-3xl"
            }
          />
          <MagneticButton to="/about" className="self-start border-white/30 text-white hover:border-white">
            Read My Story
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

export default About;
