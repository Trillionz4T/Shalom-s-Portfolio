import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import { socials, contactInfo, getWhatsAppLink } from "../constants";
import gsap from "gsap";

const Contact = () => {
  const text = `Have a site, a question, or the start of an idea?
    I'd love to hear about it and talk
    through what's possible`;
  const items = ["Let's talk", "Say hello", "Start a project", "Get in touch", "Let's talk"];
  useGSAP(() => {
    gsap.from(".social-link", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: ".social-link",
      },
    });
  }, []);
  return (
    <section
      id="contact"
      className="flex flex-col justify-between min-h-screen bg-black"
    >
      <div>
        <AnimatedHeaderSection
          subTitle={"Let's start a conversation"}
          title={"Contact"}
          text={text}
          textColor={"text-white"}
          withScrollTrigger={false}
        />
        <div className="flex px-10 font-light text-white uppercase lg:text-[32px] text-[26px] leading-none mb-10">
          <div className="flex flex-col w-full gap-10">
            <div className="social-link">
              <h2>E-mail</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="block text-xl tracking-wider lowercase transition-colors duration-200 md:text-2xl lg:text-3xl text-pretty hover:text-white/80"
              >
                {contactInfo.email}
              </a>
            </div>
            <div className="social-link">
              <h2>WhatsApp</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="block text-xl lowercase transition-colors duration-200 md:text-2xl lg:text-3xl hover:text-white/80"
              >
                {contactInfo.phoneDisplay}
              </a>
            </div>
            <div className="social-link">
              <h2>Social Media</h2>
              <div className="w-full h-px my-2 bg-white/30" />
              <div className="flex flex-wrap gap-2">
                {socials
                  .filter((social) => social.name !== "WhatsApp")
                  .map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs leading-loose tracking-wides uppercase md:text-sm hover:text-white/80 transition-colors duration-200"
                    >
                      {"{ "}
                      {social.name}
                      {" }"}
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Marquee items={items} className="text-white bg-transparent" />
    </section>
  );
};

export default Contact;
