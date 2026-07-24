import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import StatCounter from "../components/StatCounter";
import { usePageTitle } from "../hooks/usePageTitle";
import { stats, experience, education, certifications } from "../constants";

const About = () => {
  usePageTitle("About");

  const text = `Trained to read a site before drawing a line
    and to test every idea against
    how it will actually be built`;

  const philosophyText = `I believe architecture earns its place by solving real problems first — light, climate, movement, budget — and only then by being beautiful.
Every project starts with the site, the client's brief, and an honest read of what is actually possible to build well.`;

  return (
    <section className="bg-black text-white">
      <AnimatedHeaderSection
        subTitle={"Design with intention, built to endure"}
        title={"About"}
        text={text}
        textColor={"text-white"}
      />

      <div className="flex flex-col items-center gap-16 px-10 pb-20 lg:flex-row">
        <img
          src="images/man.jpg"
          alt="Shalom Kiriinya"
          className="w-full max-w-md rounded-3xl"
        />
        <AnimatedTextLines
          text={philosophyText}
          className="w-full text-xl font-light leading-relaxed tracking-wide text-white/70 md:text-2xl"
        />
      </div>

      <div className="grid grid-cols-2 gap-10 px-10 py-16 border-t border-white/10 sm:grid-cols-4">
        {stats.map((s) => (
          <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
        ))}
      </div>

      <div className="grid gap-16 px-10 py-20 border-t border-white/10 lg:grid-cols-3">
        <div>
          <h3 className="mb-6 text-sm tracking-widest uppercase text-gold">Education</h3>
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
          <h3 className="mb-6 text-sm tracking-widest uppercase text-gold">Experience</h3>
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
          <h3 className="mb-6 text-sm tracking-widest uppercase text-gold">Certifications</h3>
          <ul className="flex flex-col gap-4 text-white/70">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
