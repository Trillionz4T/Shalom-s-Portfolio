import { useParams, Link } from "react-router-dom";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import MagneticButton from "../components/MagneticButton";
import { usePageTitle } from "../hooks/usePageTitle";
import { projects, getProjectImage } from "../constants";

const Project = () => {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  usePageTitle(project ? project.name : "Project not found");

  if (!project) {
    return (
      <section className="flex flex-col items-center justify-center min-h-screen gap-8 px-10 text-center bg-black text-white">
        <p className="text-sm tracking-widest uppercase text-white/50">
          Project not found
        </p>
        <h1 className="font-light uppercase banner-text-responsive">
          Off The Plan
        </h1>
        <MagneticButton to="/work" className="text-white border-white/30 hover:border-white">
          Back to Work
        </MagneticButton>
      </section>
    );
  }

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const indexLabel = String(index + 1).padStart(2, "0");
  const countLabel = String(projects.length).padStart(2, "0");

  // Pull the first sentence of the narrative for the pull-quote panel,
  // so it echoes the story instead of repeating the hero summary verbatim.
  const pullQuote = project.narrative.split(/(?<=[.!?])\s+/)[0];

  return (
    <section className="bg-primary text-black">
      <AnimatedHeaderSection
        subTitle={project.category}
        title={project.name}
        text={project.summary}
        textColor="text-black"
      />

      {/* Stats strip */}
      <div className="grid grid-cols-2 gap-6 px-10 py-10 sm:grid-cols-5 bg-DarkLava text-primary/90">
        <div>
          <p className="text-xs tracking-widest uppercase text-gold">Location</p>
          <p className="mt-1 font-light value-text-responsive">{project.location}</p>
        </div>
        <div>
          <p className="text-xs tracking-widest uppercase text-gold">Year</p>
          <p className="mt-1 font-light value-text-responsive">{project.year}</p>
        </div>
        <div>
          <p className="text-xs tracking-widest uppercase text-gold">Type</p>
          <p className="mt-1 font-light value-text-responsive">{project.category}</p>
        </div>
        <div>
          <p className="text-xs tracking-widest uppercase text-gold">Status</p>
          <p className="mt-1 font-light value-text-responsive">{project.status}</p>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <p className="text-xs tracking-widest uppercase text-gold">Index</p>
          <p className="mt-1 font-light font-amiamie-round value-text-responsive">
            {indexLabel} / {countLabel}
          </p>
        </div>
      </div>

      {/* Cover image */}
      <div className="px-10 py-6">
        <img
          src={project.coverImage}
          alt={project.name}
          className="w-full rounded-2xl aspect-[16/9] object-cover"
        />
      </div>

      {/* Marquee divider */}
      <div className="overflow-hidden border-y border-black/10 py-6">
        <div
          className="flex w-max animate-marquee gap-[var(--gap)]"
          style={{ "--gap": "3rem" }}
        >
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center gap-[var(--gap)]">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="flex items-center gap-[var(--gap)] whitespace-nowrap uppercase text-DarkLava/70 font-light marquee-text-responsive"
                >
                  {project.name}
                  <span className="text-gold">—</span>
                  {project.category}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Narrative + details */}
      <div className="grid gap-16 px-10 py-16 lg:grid-cols-3">
        <p className="text-lg font-light leading-relaxed lg:col-span-2 text-black/70">
          {project.narrative}
        </p>
        <div className="p-6 rounded-2xl blueprint-grid">
          <h3 className="mb-4 text-sm tracking-widest uppercase text-black/40">
            Details
          </h3>
          <ul className="flex flex-col gap-4 text-black/70">
            {project.details.map((d) => (
              <li key={d} className="pl-4 border-l-2 border-gold">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Views */}
      <div className="px-10 py-16">
        <h3 className="mb-6 text-sm tracking-widest uppercase text-black/40">
          Views
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <figure>
            <img
              src={getProjectImage(project, 1)}
              alt={`${project.name} exterior`}
              className="w-full rounded-xl aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-xs tracking-widest uppercase text-SageGray">
              Exterior
            </figcaption>
          </figure>
          <figure>
            <img
              src={getProjectImage(project, 2)}
              alt={`${project.name} interior`}
              className="w-full rounded-xl aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-xs tracking-widest uppercase text-SageGray">
              Interior
            </figcaption>
          </figure>
          <figure>
            <img
              src={getProjectImage(project, 3)}
              alt={`${project.name} detail`}
              className="w-full rounded-xl aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-xs tracking-widest uppercase text-SageGray">
              Detail
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Pull quote */}
      <div className="px-10 py-24 text-center bg-DarkLava text-primary">
        <p className="max-w-4xl mx-auto font-light quote-text-responsive">
          “{pullQuote}”
        </p>
        <p className="mt-6 text-xs tracking-widest uppercase text-gold">
          {project.name} — {project.location}
        </p>
      </div>

      {/* Gallery */}
      <div className="px-10 py-16">
        <h3 className="mb-6 text-sm tracking-widest uppercase text-black/40">
          Gallery
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <img
            src={getProjectImage(project, 4)}
            alt={`${project.name} gallery view 1`}
            className="w-full rounded-2xl aspect-[4/5] object-cover"
          />
          <img
            src={getProjectImage(project, 5)}
            alt={`${project.name} gallery view 2`}
            className="w-full rounded-2xl aspect-[4/5] object-cover"
          />
        </div>
        <div className="mt-4">
          <img
            src={getProjectImage(project, 6)}
            alt={`${project.name} gallery view 3`}
            className="w-full rounded-2xl aspect-[16/9] object-cover"
          />
        </div>
      </div>

      {/* Prev / Next */}
      <div className="flex flex-col gap-6 px-10 py-16 border-t border-black/10 sm:flex-row sm:items-center sm:justify-between">
        <Link to={`/work/${prev.slug}`} className="group">
          <p className="text-xs tracking-widest uppercase text-black/40">Previous</p>
          <p className="text-xl transition-opacity group-hover:opacity-60">{prev.name}</p>
        </Link>
        <MagneticButton to="/work" className="text-black border-black/30 hover:border-black">
          All Work
        </MagneticButton>
        <Link to={`/work/${next.slug}`} className="text-right group">
          <p className="text-xs tracking-widest uppercase text-black/40">Next</p>
          <p className="text-xl transition-opacity group-hover:opacity-60">{next.name}</p>
        </Link>
      </div>
    </section>
  );
};

export default Project;