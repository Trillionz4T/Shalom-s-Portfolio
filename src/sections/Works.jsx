import { Icon } from "@iconify/react/dist/iconify.js";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import MagneticButton from "../components/MagneticButton";
import { projects as allProjects } from "../constants";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";

const Works = ({
  limit,
  ctaTo,
  ctaLabel = "View All Work",
  withScrollTrigger = true,
  subTitle = "Form follows feeling, grounded in function",
  title = "Works",
  text = `Selected projects, carefully considered
    from first concept to final handover,
    across residential, civic, and cultural work.`,
}) => {
  const data = limit ? allProjects.slice(0, limit) : allProjects;
  const overlayRefs = useRef([]);
  const previewRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(null);

  const mouse = useRef({ x: 0, y: 0 });
  const moveX = useRef(null);
  const moveY = useRef(null);

  useGSAP(() => {
    moveX.current = gsap.quickTo(previewRef.current, "x", {
      duration: 1.5,
      ease: "power3.out",
    });
    moveY.current = gsap.quickTo(previewRef.current, "y", {
      duration: 2,
      ease: "power3.out",
    });

    gsap.from(".project-item", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: ".project-item",
      },
    });
  }, [data.length]);

  const handleMouseEnter = (index) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(index);

    const el = overlayRefs.current[index];
    if (!el) return;

    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
        duration: 0.15,
        ease: "power2.out",
      }
    );

    gsap.to(previewRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (index) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(null);

    const el = overlayRefs.current[index];
    if (!el) return;

    gsap.killTweensOf(el);
    gsap.to(el, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      duration: 0.2,
      ease: "power2.in",
    });

    gsap.to(previewRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    mouse.current.x = e.clientX + 24;
    mouse.current.y = e.clientY + 24;
    moveX.current(mouse.current.x);
    moveY.current(mouse.current.y);
  };

  return (
    <section id="work" className="flex flex-col min-h-screen">
      <AnimatedHeaderSection
        subTitle={subTitle}
        title={title}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={withScrollTrigger}
      />
      <div
        className="relative flex flex-col font-light"
        onMouseMove={handleMouseMove}
      >
        {data.map((project, index) => (
          <Link
            to={`/work/${project.slug}`}
            key={project.id}
            className="relative flex flex-col gap-1 py-5 cursor-pointer group md:gap-0 project-item"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            {/* overlay */}
            <div
              ref={(el) => {
                overlayRefs.current[index] = el;
              }}
              className="absolute inset-0 hidden md:block duration-200 bg-black -z-10 clip-path"
            />

            {/* title */}
            <div className="flex justify-between px-10 text-black transition-all duration-500 md:group-hover:px-12 md:group-hover:text-white">
              <h2 className="flex items-baseline gap-4 lg:text-[32px] text-[26px] leading-none">
                <span className="text-base font-light tracking-widest text-black/30 md:group-hover:text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {project.name}
              </h2>
              <Icon
                icon="lucide:arrow-up-right"
                className="shrink-0 md:size-6 size-5"
              />
            </div>
            {/* divider */}
            <div className="w-full h-0.5 bg-black/80" />
            {/* tags */}
            <div className="flex flex-wrap px-10 text-xs leading-loose uppercase transition-all duration-500 md:text-sm gap-x-5 md:group-hover:px-12">
              {project.tags.map((tag) => (
                <p
                  key={tag.id}
                  className="text-black transition-colors duration-500 md:group-hover:text-white"
                >
                  {tag.name}
                </p>
              ))}
            </div>
            {/* mobile preview image */}
            <div className="relative flex items-center justify-center px-10 md:hidden h-[400px]">
              <img
                src={project.coverImage}
                alt={`${project.name} preview`}
                className="object-cover w-full h-full rounded-md"
              />
            </div>
          </Link>
        ))}
        {/* desktop floating preview */}
        <div
          ref={previewRef}
          className="fixed -top-2/6 left-0 z-50 overflow-hidden border-8 border-black pointer-events-none w-[960px] aspect-[16/10] md:block hidden opacity-0"
        >
          {currentIndex !== null && (
            <img
              src={data[currentIndex]?.coverImage}
              alt={`${data[currentIndex]?.name} preview`}
              className="object-cover w-full h-full"
            />
          )}
        </div>
      </div>
      {ctaTo && (
        <div className="flex justify-center pb-20">
          <MagneticButton to={ctaTo} className="border-black/30 text-black hover:border-black">
            {ctaLabel}
          </MagneticButton>
        </div>
      )}
    </section>
  );
};

export default Works;