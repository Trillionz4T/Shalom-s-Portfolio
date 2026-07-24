import { Download } from "lucide-react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import StatCounter from "../components/StatCounter";
import { usePageTitle } from "../hooks/usePageTitle";

// NOTE: these were previously imported from "../constants" but that data
// didn't match Shalom's actual CV / published research, so it's defined
// here directly. If constants.js exports shared values used elsewhere on
// the site, update them there too so the two stay in sync.

const stats = [
  { value: 7, suffix: "+", label: "Years in Community Leadership" },
  { value: 3, suffix: "", label: "Case Studies Researched" },
  { value: 5, suffix: "", label: "Volunteers Coordinated" },
  { value: 1, suffix: "", label: "Published Journal Paper" },
];

const education = [
  {
    title: "Bachelor of Architecture (B.Arch. Hons.)",
    org: "Jomo Kenyatta University of Agriculture and Technology",
    period: "2024 – 2026",
  },
  {
    title: "Bachelor of Architectural Studies",
    org: "Jomo Kenyatta University of Agriculture and Technology",
    period: "2019 – 2024",
  },
];

const experience = [
  {
    title: "Architectural Attachee",
    org: "State Department of Public Works, Voi",
    period: "Feb – May 2023 · Mar – May 2024",
  },
  {
    title: "Architectural Attachee",
    org: "Dice Concepts, Nairobi",
    period: "Jan – Mar 2022",
  },
  {
    title: "Children's Programme Director",
    org: "Taveta Children's Assistance",
    period: "Dec 2018 – Present",
  },
  {
    title: "Youth Treasurer",
    org: "Taveta Children's Assistance",
    period: "Aug 2025 – Present",
  },
];

const publications = [
  {
    title:
      "Integrating Vernacular Taita Passive Design Strategies into Contemporary Buildings in the Hot and Dry Climate of Voi, Kenya",
    org: "SABS Journal of Environment, Space and Society, Vol. 1 (2026)",
  },
  {
    title: "Tumaini Primary School, Voi — Design Project",
    org: "Climate-responsive school design in Stabilized Earth Blocks, built around courtyards for passive cooling",
  },
];

const documents = [
  { label: "Download CV", href: "/documents/Shalom-Kiriinya-CV.pdf" },
  {
    label: "Download Research Paper",
    href: "/documents/Shalom-Kiriinya-Research-Paper.pdf",
  },
];

const About = () => {
  usePageTitle("About");

  const text = `Trained to read a site's climate and culture
    before drawing a line, and to test every idea
    against how it will actually perform and be built`;

  const philosophyText = `My focus is climate-responsive design — architecture that stays comfortable without leaning on energy-intensive mechanical systems. Growing up in Taita, I kept coming back to one question: why design as if the local climate and culture aren't already offering the answer?
That question shaped my published research at JKUAT on integrating vernacular Taita passive strategies, thermal mass, cross-ventilation, orientation, shading, into contemporary buildings. I bring the same instinct into every project: understand the site and the people who'll use it, then design something worth building.`;

  return (
    <section className="bg-black text-white">
      <AnimatedHeaderSection
        subTitle={"Vernacular wisdom, contemporary practice"}
        title={"About"}
        text={text}
        textColor={"text-white"}
      />

      <div className="flex flex-col items-center gap-16 px-10 pb-12 lg:flex-row">
        <img
          src="/images/man.jpg"
          alt="Shalom Kendi Kiriinya"
          className="w-full max-w-md rounded-3xl object-cover"
        />
        <AnimatedTextLines
          text={philosophyText}
          className="w-full text-xl font-light leading-relaxed tracking-wide text-white/70 md:text-2xl"
        />
      </div>

      <div className="flex flex-wrap gap-4 px-10 pb-20">
        {documents.map((doc) => (
          <a
            key={doc.label}
            href={doc.href}
            download
            className="inline-flex items-center gap-2 rounded-full border border-gold px-6 py-3 text-sm uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-black"
          >
            <Download size={16} />
            {doc.label}
          </a>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-10 border-t border-white/10 px-10 py-16 sm:grid-cols-4">
        {stats.map((s) => (
          <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
        ))}
      </div>

      <div className="grid gap-16 border-t border-white/10 px-10 py-20 lg:grid-cols-3">
        <div>
          <h3 className="mb-6 text-sm uppercase tracking-widest text-gold">Education</h3>
          <ul className="flex flex-col gap-4 text-white/70">
            {education.map((e) => (
              <li key={e.title}>
                <p className="text-white">{e.title}</p>
                <p className="text-sm">
                  {e.org} · {e.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-6 text-sm uppercase tracking-widest text-gold">Experience</h3>
          <ul className="flex flex-col gap-4 text-white/70">
            {experience.map((e) => (
              <li key={e.title}>
                <p className="text-white">{e.title}</p>
                <p className="text-sm">
                  {e.org} · {e.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-6 text-sm uppercase tracking-widest text-gold">
            Research &amp; Publications
          </h3>
          <ul className="flex flex-col gap-4 text-white/70">
            {publications.map((p) => (
              <li key={p.title}>
                <p className="text-white">{p.title}</p>
                <p className="text-sm">{p.org}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;