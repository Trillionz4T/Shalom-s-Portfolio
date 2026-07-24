import { useRef } from "react";
import { usePageTitle } from "../hooks/usePageTitle";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import display1 from "../assets/photos/sketch8.jpeg";
import display2 from "../assets/photos/sketch5.jpeg";
import display3 from "../assets/photos/sketch6.jpeg";
import display4 from "../assets/photos/sketch9.jpeg";


// ScrollTrigger is assumed to already be registered globally (e.g. in
// App.jsx, since the original Services page used it without importing
// it here). If it isn't registered anywhere yet, uncomment below:
// import ScrollTrigger from "gsap/ScrollTrigger";
// gsap.registerPlugin(ScrollTrigger);

/* ==========================================================================
   PROJECT BOARD — component + data + page, all in one file.

   IMAGE PLACEHOLDERS: every image slot falls back to a dashed-border
   box labelled with its caption when no `src` is supplied. Add a
   `src` once you have the real image and the placeholder disappears
   automatically.
   ========================================================================== */

// Static maps so Tailwind's class scanner can find the literal class
// names at build time (template-literal class names like
// `grid-cols-${n}` will NOT be picked up by Tailwind — don't do that).
const COLS_MAP = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

const ASPECT_MAP = {
  square: "aspect-square",
  wide: "aspect-[16/10]",
  tall: "aspect-[3/4]",
  panorama: "aspect-[21/9]",
};

/* ------------------------------ Icons ------------------------------ */

/** Small cyclical concept-diagram icon — three linked nodes, decorative. */
const ProcessIcon = ({ dark = false, className = "w-9 h-9" }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <path
      d="M22 9 C28 12 31 18 31 24"
      className={dark ? "stroke-white/35" : "stroke-black/25"}
      strokeWidth="1"
      fill="none"
    />
    <path
      d="M29 27 C22 30 16 30 10 27"
      className={dark ? "stroke-white/35" : "stroke-black/25"}
      strokeWidth="1"
      fill="none"
    />
    <path
      d="M9 25 C11 18 14 12 18 9"
      className={dark ? "stroke-white/35" : "stroke-black/25"}
      strokeWidth="1"
      fill="none"
    />
    <circle cx="20" cy="8" r="2.5" className={dark ? "fill-white/70" : "fill-black/50"} />
    <circle cx="32" cy="28" r="2.5" className={dark ? "fill-white/70" : "fill-black/50"} />
    <circle cx="8" cy="28" r="2.5" className={dark ? "fill-white/70" : "fill-black/50"} />
  </svg>
);

/** Small orientation / compass-style mark, decorative. */
const CompassIcon = ({ dark = false, className = "w-7 h-7" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <circle
      cx="16"
      cy="16"
      r="12.5"
      className={dark ? "stroke-white/35" : "stroke-black/25"}
      strokeWidth="1"
      fill="none"
    />
    <path d="M16 6 L18.5 12 L13.5 12 Z" className={dark ? "fill-white/60" : "fill-black/45"} />
    <circle cx="16" cy="16" r="1.4" className={dark ? "fill-white/60" : "fill-black/45"} />
  </svg>
);

const ICONS = { process: ProcessIcon, compass: CompassIcon };

/** Thin divider with an arrow, marking a typological progression between two thumbnail groups. */
const SequenceArrow = ({ label, dark = false }) => (
  <div className="flex items-center gap-3 py-1">
    <span className={`h-px flex-1 ${dark ? "bg-white/15" : "bg-black/15"}`} />
    <svg
      viewBox="0 0 16 10"
      className={`w-4 h-2.5 ${dark ? "text-white/40" : "text-black/30"}`}
      aria-hidden="true"
    >
      <path d="M0 5 H11 M7 1 L11 5 L7 9" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
    {label && (
      <span
        className={`whitespace-nowrap text-[10px] uppercase tracking-[0.2em] ${
          dark ? "text-white/40" : "text-black/40"
        }`}
      >
        {label}
      </span>
    )}
    <span className={`h-px flex-1 ${dark ? "bg-white/15" : "bg-black/15"}`} />
  </div>
);

/** Soft abstract shape used behind the portrait in ProfileBanner. */
const OrganicBlob = ({ className = "" }) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
    <path
      d="M52 18 C84 2 138 8 162 42 C186 76 182 124 152 152 C122 180 64 184 34 156 C4 128 0 78 18 48 C26 34 38 24 52 18 Z"
      className="fill-black/[0.05]"
    />
  </svg>
);

/* --------------------------- Image slots --------------------------- */

/** Single image slot. Renders the real image once `src` exists, otherwise a labelled placeholder. */
const ImageSlot = ({ src, caption, alt, aspect = "square", dark = false }) => {
  const ratio = ASPECT_MAP[aspect] || ASPECT_MAP.square;

  const isVideo = src?.match(/\.(mp4|webm|ogg)$/i);
  return (
    <figure className="flex flex-col gap-2">
      <div
        className={`relative overflow-hidden ${ratio} ${
          dark ? "bg-white/5 border border-white/15" : "bg-black/[0.04] border border-black/10"
        }`}
      >
        {src ? 
          isVideo ? (
            <video
              src={src}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
          <img
            src={src}
            alt={alt || caption || "Project image"}
            className="absolute inset-0 object-cover w-full h-full"
          />
        ) : (
          <div
            className={`absolute inset-0 flex items-center justify-center px-3 text-center text-[10px] uppercase tracking-[0.2em] ${
              dark ? "text-white/30" : "text-black/30"
            }`}
          >
            {caption || "Image"}
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`text-[11px] uppercase tracking-wide ${dark ? "text-white/40" : "text-black/40"}`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

const ThumbnailGrid = ({ images = [], dark = false }) => (
  <div className={`grid gap-3 ${COLS_MAP[Math.min(images.length, 4)] || COLS_MAP[2]}`}>
    {images.map((img, i) => (
      <ImageSlot key={i} dark={dark} {...img} />
    ))}
  </div>
);

/* -------------------------- Page-half panel -------------------------- */

/**
 * One page-half's visual content: optional decorative icon, optional
 * floating tag, one or more thumbnail groups (with optional sequence
 * arrows between them), and one large feature image.
 */
const ProjectPanel = ({ groups = [], feature, icon, tag, dark = false }) => {
  const Icon = icon && ICONS[icon];
  return (
    <div className="relative flex flex-col gap-5">
      {tag && (
        <span
          className={`self-end -mb-2 text-[10px] uppercase tracking-[0.2em] ${
            dark ? "text-white/40" : "text-black/40"
          }`}
        >
          {tag}
        </span>
      )}
      {Icon && (
        <div className="flex justify-end">
          <Icon dark={dark} />
        </div>
      )}
      {groups.map((group, i) => (
        <div key={i} className="flex flex-col gap-3">
          {group.sequence && <SequenceArrow label={group.sequenceLabel} dark={dark} />}
          <ThumbnailGrid images={group.images} dark={dark} />
        </div>
      ))}
      {feature && <ImageSlot dark={dark} aspect={feature.aspect || "wide"} {...feature} />}
    </div>
  );
};

/* ----------------------------- Project board ----------------------------- */

/**
 * One full project — number, period, title, description on the left
 * half, paired with its own visual panel; a second, purely visual
 * panel on the right half. Either half can be flipped to the dark
 * theme used on one of the boards in the reference.
 *
 * project = {
 *   id, period, title, subtitle, studio, description,
 *   leftTheme: 'light' | 'dark',   // default 'light'
 *   rightTheme: 'light' | 'dark',  // default 'light'
 *   panels: [ pageLeft, pageRight ], // each = { icon, tag, groups, feature }
 * }
 */
const ProjectBoard = ({ project }) => {
  const {
    id,
    period,
    title,
    subtitle,
    studio,
    description,
    leftTheme = "light",
    rightTheme = "light",
    panels = [],
  } = project;

  const leftDark = leftTheme === "dark";
  const rightDark = rightTheme === "dark";

  return (
    <article className="grid overflow-hidden border md:grid-cols-2 border-black/10">
      {/* Left half — project info + its own visual panel */}
      <div
        className={`flex flex-col gap-6 p-8 border-b md:border-b-0 md:border-r md:p-10 ${
          leftDark ? "bg-black text-white border-white/10" : "bg-primary border-black/10"
        }`}
      >
        <div className="flex items-baseline gap-4">
          <span className="text-4xl font-light leading-none text-gold">{id}</span>
          {period && (
            <span
              className={`text-[11px] uppercase tracking-[0.25em] ${
                leftDark ? "text-white/40" : "text-black/40"
              }`}
            >
              {period}
            </span>
          )}
        </div>

        <div>
          <h3 className="text-2xl font-light leading-snug md:text-3xl">{title}</h3>
          {subtitle && (
            <p className={`mt-1 text-sm ${leftDark ? "text-white/50" : "text-black/50"}`}>{subtitle}</p>
          )}
          {studio && (
            <p
              className={`mt-3 text-[11px] uppercase tracking-wide ${
                leftDark ? "text-white/40" : "text-black/40"
              }`}
            >
              {studio}
            </p>
          )}
        </div>

        {description && (
          <p className={`text-sm leading-relaxed ${leftDark ? "text-white/60" : "text-black/60"}`}>
            {description}
          </p>
        )}

        {panels[0] && <ProjectPanel {...panels[0]} dark={leftDark} />}
      </div>

      {/* Right half — purely visual panel */}
      <div
        className={`flex flex-col justify-center gap-6 p-8 md:p-10 ${
          rightDark ? "bg-black text-white" : "bg-primary"
        }`}
      >
        {panels[1] && <ProjectPanel {...panels[1]} dark={rightDark} />}
      </div>
    </article>
  );
};

/* ----------------------------- Profile banner ----------------------------- */

/**
 * Recreates the header band from the top of the reference image:
 * portrait photo (with the soft organic shape behind it), name, and
 * a small label/value list.
 */
const ProfileBanner = ({ name, role, photo, meta = [] }) => (
  <div className="relative grid gap-8 p-8 overflow-hidden bg-black/[0.03] md:grid-cols-[200px_1fr] md:p-12">
    <OrganicBlob className="absolute w-72 h-72 pointer-events-none -left-12 -top-16" />

    <div className="relative overflow-hidden bg-black/10 aspect-[3/4]">
      {photo ? (
        <img src={photo} alt={name} className="object-cover w-full h-full" />
      ) : (
        <div className="flex items-center justify-center h-full text-[10px] uppercase tracking-[0.2em] text-black/30">
          Portrait
        </div>
      )}
    </div>

    <div className="relative flex flex-col justify-center gap-4">
      <div>
        <h2 className="text-3xl font-light tracking-wide md:text-4xl">{name}</h2>
        {role && <p className="mt-1 text-sm text-black/50">{role}</p>}
      </div>
      {meta.length > 0 && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          {meta.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="uppercase tracking-wide text-black/40">{label}</dt>
              <dd className="text-black/70">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  </div>
);

/* ------------------------------- Data ------------------------------- */

// Header band content — adapted from "school / major / field" in the
// reference to fit a practicing architect rather than a job-seeking
// student. Swap in real details (and a real photo) whenever ready.
const profile = {
  name: "Shalom Kiriinya",
  role: "Architect",
  photo: "/images/man.jpg", // e.g. "/images/profile/shalom.jpg"
  meta: [
    { label: "Practice", value: "Shalom Kiriinya Architecture" },
    { label: "Focus", value: "Architectural Design" },
    { label: "Based In", value: "Nairobi, Kenya" },
  ],
};

// Sample data exercising every feature above — icons, sequence
// arrows, a floating tag, and a full dark-theme page-half — mapped
// to the three boards in the reference image. Replace captions with
// real `src` paths and copy with your own project narrative.
const projectBoards = [
  {
    id: "01",
    period: "2024 — 2025",
    title: "Between Public and Private",
    subtitle: "Mixed-Use Exhibition & Residence",
    studio: "Site analysis, massing & gallery sequence",
    description:
      "A site bounded by a busy arterial road and a quiet residential edge, resolved as a gallery and residence that mediates between the two — replace with your own project narrative.",
    panels: [
      {
        icon: "process",
        groups: [{ images: [{ src: "/pins/sitecncpt.jfif", caption: "Site Context" }, { src: "/pins/cncpt.jfif", caption: "Concept Diagram" }] }],
        feature: { src: "/pins/mss.mp4", caption: "Massing Render", aspect: "wide" },
      },
      {
        icon: "compass",
        groups: [
          {
            images: [
              { src: display1, caption: "Form Study 01" },
              { src: display2, caption: "Form Study 02" },
              { src: display3, caption: "Form Study 03" },
            ],
          },
        ],
        feature: { src: display4, caption: "Design & Form", aspect: "wide" },
      },
    ],
  },
  {
    id: "02",
    period: "2025",
    title: "Extension of Street",
    subtitle: "High-Rise Mixed-Use",
    studio: "Business district master plan & tower design",
    description:
      "A high-rise inserted into a dense commercial district, extending the street's public life vertically through stacked civic floors — replace with your own project narrative.",
    panels: [
      {
        groups: [
          { images: [{ src: "/pins/pdm.jfif", caption: "Podium Floor Plan" }, { src: "/pins/typcl.jfif", caption: "Typical Floor Plan" }] },
          {
            images: [{ src: "/pins/tower.jfif", caption: "Tower Floor Plan" }, { src: "/pins/roof.jfif", caption: "Roof Floor Plan" }],
            sequence: true,
            sequenceLabel: "Typical \u2192 Tower",
          },
        ],
        feature: { src: "/pins/tower-ele.jfif", caption: "Tower Elevation Render", aspect: "tall" },
      },
      {
        feature: { src: "/pins/atrium-photo.jfif", caption: "Atrium Interior Photo", aspect: "wide" },
        groups: [{ images: [{ src: "/pins/st-pln.jfif", caption: "Site Plan" }, { src: "/pins/atrm1.jfif", caption: "Atrium Environment Render" }] }],
      },
    ],
  },
  {
    id: "03",
    period: "2025 — 2026",
    title: "A Connecting Architecture",
    subtitle: "Transit Hub & Public Plaza — Graduate Project",
    studio: "Pedestrian flow, market hall & underground concourse",
    description:
      "A below-grade concourse and market hall that knits together a transit interchange and the street life above it — replace with your own project narrative.",
    leftTheme: "dark",
    panels: [
      {
        tag: "Site Studies",
        groups: [
          {
            images: [
              { src: "/pins/pdstrn.jfif", caption: "Pedestrian Flow" },
              { src: "/pins/rhythm.jfif", caption: "Daily Rhythm" },
              { src: "/pins/street.jfif", caption: "Street Life" },
            ],
          },
        ],
        feature: { src: "/pins/long.jfif", caption: "Long Section Render", aspect: "panorama" },
      },
      {
        groups: [
          {
            images: [
              { src: "/pins/master.jfif", caption: "Master Plan" },
              { src: "/pins/b2.jfif", caption: "B2 Floor Plan" },
              { src: "/pins/1f.jfif", caption: "1F Floor Plan" },
              { src: "/pins/2f.jfif", caption: "2F Floor Plan" },
            ],
          },
        ],
        feature: { src: "/pins/conc-rnd2.jfif", caption: "Concourse Render", aspect: "panorama" },
      },
    ],
  },
];

/* -------------------------------- Page -------------------------------- */

const Services = () => {
  usePageTitle("Selected Works");
  const boardsRef = useRef([]);

  useGSAP(() => {
    boardsRef.current.forEach((el) => {
      if (!el) return;
      gsap.from(el, {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });
  }, []);

  return (
    <section className="px-6 py-24 bg-primary text-black md:px-10">
      <div className="mb-16 md:mb-20">
        <ProfileBanner {...profile} />
      </div>

      <header className="max-w-3xl mb-16 md:mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-gold">Portfolio</span>
        <h1 className="mt-4 text-4xl font-light tracking-wide uppercase md:text-5xl">
          Selected Works
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-black/60 md:text-base">
          A record of design studio and professional projects, from concept
          through construction documentation.
        </p>
      </header>

      <div className="flex flex-col gap-10 md:gap-14">
        {projectBoards.map((project, i) => (
          <div key={project.id} ref={(el) => (boardsRef.current[i] = el)}>
            <ProjectBoard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;