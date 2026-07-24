// index.js — single source of truth for site content

// ---------------------------------------------------------------------
// Image imports
// ---------------------------------------------------------------------
// `assets/` sits at the project root, as a SIBLING of `src/`, not inside
// it — so these are relative imports (../../ from src/constants/) rather
// than absolute "/assets/..." paths. Bundlers (Vite/CRA) process these
// through JS imports so they get hashed/optimized at build time.
//
// `public/images/projectN.jpg` is different: anything in `public/` is
// served as-is from the web root, so those are referenced as plain
// absolute path strings ("/images/project1.jpg") — no import needed.

// Dedicated project photography (projects 1–3 only — no project4 folder exists yet)
import project1Image1 from "../assets/project1/img1.png";
import project1Image2 from "../assets/project1/img2.png";
import project1Image3 from "../assets/project1/img3.png";
import project2Image1 from "../assets/project2/image1.jpg";
import project2Image2 from "../assets/project2/image2.jpg";
import project2Image3 from "../assets/project2/image3.jpg";
import project3Image1 from "../assets/project3/render1.jpeg";
import project3Image2 from "../assets/project3/render2.jpeg";
import project3Image3 from "../assets/project3/render3.jpeg";

// General-purpose pool — used to fill out project4 (no dedicated folder)
// and to supplement the three "extra" pin-based projects
import background1 from "../assets/photos/int1.jpeg";
import background2 from "../assets/photos/pic1.jpeg";
import background3 from "../assets/photos/sketch4.jpeg";
import photo1 from "../assets/photos/sketch1.jpeg";
import photo2 from "../assets/photos/sketch2.jpeg";
import photo3 from "../assets/photos/sketch3.jpeg";
import works1 from "../assets/project1/render3.jpeg";
import works2 from "../assets/project1/render4.jpeg";

// Pins — cover images for the three "extra" projects (5, 6, 7)
import pin1 from "../assets/project3/render1.jpeg";
import pin2 from "../assets/project3/render2.jpeg";
import pin3 from "../assets/project3/render3.jpeg";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Contact", to: "/contact" },
];

export const contactInfo = {
  email: "kiriinyakendi2@gmail.com",
  phoneDisplay: "+254 725 556123",
  whatsappNumber: "254725556123",
  whatsappMessage:
    "Hi Shalom, I came across your architecture portfolio and would love to talk about a project.",
  location: "Nairobi, Kenya",
};

export const getWhatsAppLink = (message = contactInfo.whatsappMessage) =>
  `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;

// Instagram and LinkedIn as provided. WhatsApp deep-links to a chat
// with a pre-filled message instead of just dialling the number.
export const socials = [
  {
    name: "Instagram",
    icon: "mdi:instagram",
    href: "https://www.instagram.com/shalomkendy?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
  {
    name: "WhatsApp",
    icon: "mdi:whatsapp",
    href: getWhatsAppLink(),
  },
  {
    name: "LinkedIn",
    icon: "mdi:linkedin",
    href: "https://www.linkedin.com/",
  },
];

export const servicesData = [
  {
    title: "Concept & Design",
    description:
      "Every project starts with the site. I translate context, climate, and brief into a clear design concept — tested through massing studies before a single working drawing is produced.",
    items: [
      {
        title: "Site & Context Analysis",
        description: "(Topography, climate, zoning, access)",
      },
      {
        title: "Conceptual Massing",
        description: "(Volumetric studies, design narratives)",
      },
      {
        title: "Design Presentations",
        description: "(Boards, client workshops, sign-off)",
      },
    ],
  },
  {
    title: "Design Development & Documentation",
    description:
      "A good concept still has to be buildable. I produce construction-ready drawings and coordinate every consultant so the design survives contact with a real contractor and a real budget.",
    items: [
      {
        title: "Construction Drawings",
        description: "(Plans, sections, elevations, details)",
      },
      {
        title: "Materials & Finishes Schedule",
        description: "(Specification, sourcing, sampling)",
      },
      {
        title: "Consultant Coordination",
        description: "(Structural, MEP, civil, quantity surveying)",
      },
    ],
  },
  {
    title: "3D Visualization & Experience",
    description:
      "Clients shouldn't have to imagine a building from a floor plan. I produce photoreal renders and walkthroughs so every stakeholder can approve a design they can actually see.",
    items: [
      { title: "Photoreal Renders", description: "(Exterior & interior CGI)" },
      { title: "Walkthrough Animations", description: "(Cinematic fly-throughs)" },
      { title: "Virtual Reality Previews", description: "(Immersive client review)" },
    ],
  },
  {
    title: "Construction Administration",
    description:
      "Design intent is only ever as good as its execution on site. I stay involved through construction — reviewing work, resolving issues, and protecting the design through to handover.",
    items: [
      { title: "Site Supervision", description: "(Quality & schedule oversight)" },
      { title: "Contractor Coordination", description: "(RFIs, submittals, site instructions)" },
      { title: "Handover & Close-out", description: "(Snag lists, as-builts, certification)" },
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    text: "Site visits, client briefing, and research into context, constraints, and ambition.",
  },
  {
    step: "02",
    title: "Design",
    text: "Concept sketches, massing studies, and iterative design development with regular review.",
  },
  {
    step: "03",
    title: "Document",
    text: "Construction-ready drawings, specifications, and approvals coordinated with consultants.",
  },
  {
    step: "04",
    title: "Deliver",
    text: "Site supervision, contractor coordination, and a considered handover.",
  },
];

// ---------------------------------------------------------------------
// getProjectImage(project, index)
// ---------------------------------------------------------------------
// A single defensive accessor every component should use instead of
// reaching into `project.images` directly. index 0 always returns the
// project's cover/hero shot. Any index >= 1 cycles through that
// project's `images` pool (wrapping with modulo), so a page that needs
// more image slots than a project has dedicated photos for will still
// always resolve to a real image instead of undefined — it just reuses
// shots rather than breaking.
export const getProjectImage = (project, index) => {
  if (index === 0) return project.coverImage;
  const pool = project.images && project.images.length ? project.images : [project.coverImage];
  return pool[(index - 1) % pool.length];
};

export const projects = [
  {
    id: 1,
    slug: "meridian-courtyard-house",
    name: "Meridian Courtyard House",
    category: "Residential",
    location: "Nairobi, Kenya",
    year: "2025",
    status: "Completed",
    size: "480 m²",
    tags: [
      { id: 1, name: "Residential" },
      { id: 2, name: "480 m²" },
      { id: 3, name: "Concrete & Timber" },
    ],
    summary:
      "A single-storey courtyard residence organised around a central reflecting pool, using cross-ventilation and deep overhangs in place of mechanical cooling.",
    narrative:
      "Set on a quiet plot in Nairobi's Lavington area, Meridian Courtyard House turns inward around a shallow reflecting pool that cools and quiets every room facing it. Exposed concrete blockwork and timber screens trade a closed street face for an open, breathing interior, while a low-slung roofline keeps the house from overpowering its garden. The brief called for a family home that could host large gatherings without ever feeling institutional — the courtyard does both, expanding for parties and contracting for ordinary Tuesdays.",
    details: [
      "Central courtyard regulates cross-ventilation, daylight, and acoustic privacy",
      "Locally quarried stone plinth grounds the timber-clad upper volumes",
      "Operable timber screens let the envelope open fully during the dry season",
    ],
    coverImage: works2,
    images: [project1Image1, project1Image2, project1Image3],
  },
  {
    id: 2,
    slug: "equator-exhibition-pavilion",
    name: "Equator Exhibition Pavilion",
    category: "Cultural",
    location: "Nairobi, Kenya",
    year: "2024",
    status: "Completed",
    size: "2,100 m²",
    tags: [
      { id: 1, name: "Cultural" },
      { id: 2, name: "2,100 m²" },
      { id: 3, name: "Steel & Glass" },
    ],
    summary:
      "A folded-roof pavilion and gallery wing for rotating exhibitions, threading a public plaza beneath a deep cantilevered canopy.",
    narrative:
      "Equator Exhibition Pavilion was commissioned as a flexible home for travelling exhibitions that previously had nowhere appropriate to land in the city. A single folded steel roof shelters both an enclosed gallery and an open-air plaza, letting the building host anything from a formal opening night to an impromptu Saturday market. The cantilever was pushed as far as the structure would allow, so the plaza reads as genuinely covered outdoor space rather than a leftover gap between buildings.",
    details: [
      "23-metre cantilevered canopy creates column-free public gathering space",
      "Gallery climate control is zoned independently from the open plaza",
      "Folded roof geometry doubles as a rainwater harvesting surface",
    ],
    coverImage: project2Image1,
    images: [project2Image1, project2Image2, project2Image3],
  },
  {
    id: 3,
    slug: "highland-ridge-residences",
    name: "Highland Ridge Residences",
    category: "Residential",
    location: "Kiambu, Kenya",
    year: "2023",
    status: "Completed",
    size: "3,600 m²",
    tags: [
      { id: 1, name: "Residential" },
      { id: 2, name: "3,600 m²" },
      { id: 3, name: "Brick & Render" },
    ],
    summary:
      "A terraced cluster of fourteen units following the site's natural contours, built around shared courtyards rather than a single shared driveway.",
    narrative:
      "Rather than cut and fill a sloped site into flat building pads, Highland Ridge Residences steps fourteen units down the hillside in three terraces, each sharing a small communal courtyard instead of facing a parking aisle. The arrangement preserved most of the site's existing trees and let every unit keep a view that a flatter layout would have blocked for half the residents. Brick and lime render were chosen for their low maintenance and the way they age into the landscape over time.",
    details: [
      "Stepped terraces follow existing contours, minimising cut-and-fill",
      "Shared courtyards replace through-traffic driveways at each terrace",
      "Passive stack ventilation keeps units cool without mechanical air conditioning",
    ],
    coverImage: project3Image1,
    images: [project3Image1, project3Image2, project3Image3],
  },
  {
    id: 4,
    slug: "riverside-mixed-use-tower",
    name: "Riverside Mixed-Use Tower",
    category: "Mixed-Use",
    location: "Nairobi, Kenya",
    year: "2025",
    status: "In Progress",
    size: "18,400 m²",
    tags: [
      { id: 1, name: "Mixed-Use" },
      { id: 2, name: "18,400 m²" },
      { id: 3, name: "Glass & Aluminium" },
    ],
    summary:
      "A sixteen-storey tower combining ground-floor retail, mid-rise offices, and a rooftop sky-garden behind a sun-tuned perforated facade.",
    narrative:
      "Currently under construction along the Nairobi River corridor, Riverside Mixed-Use Tower stacks retail, office, and a public rooftop garden into a single sixteen-storey block. The east and west facades carry a perforated aluminium screen, angled and sized panel by panel to cut direct equatorial sun while keeping diffuse daylight and river views intact. The ground floor is deliberately porous — a covered arcade lets pedestrians cut through the block rather than walk around it.",
    details: [
      "Perforation pattern on the facade is tuned panel-by-panel to the sun path",
      "Ground floor arcade maintains a public pedestrian route through the block",
      "Rooftop sky-garden doubles as stormwater attenuation for the site",
    ],
    // No dedicated project4 folder exists yet — sourced from the general pool
    coverImage: background1,
    images: [background2, background3, photo1, photo2, photo3, works1, works2],
  },
  {
    id: 5,
    slug: "lakeview-cultural-centre",
    name: "Lakeview Cultural Centre",
    category: "Civic",
    location: "Kisumu, Kenya",
    year: "2022",
    status: "Completed",
    size: "4,950 m²",
    tags: [
      { id: 1, name: "Civic" },
      { id: 2, name: "4,950 m²" },
      { id: 3, name: "Concrete & Timber" },
    ],
    summary:
      "A civic hall and library connected by a sunken plaza, conceived as the street itself stepping down into the building's section.",
    narrative:
      "Lakeview Cultural Centre treats the public hall and library as two ends of a single sunken plaza that drops half a level below street grade, drawing pedestrians down into the building rather than asking them to find a front door. Long-span timber trusses span the hall to keep the floor free of columns for everything from council meetings to wedding receptions, while the library wraps a quieter, top-lit reading court at the building's rear.",
    details: [
      "Sunken plaza extends the public street into the building's section",
      "Column-free hall spans 24 metres using exposed timber trusses",
      "Top-lit reading court gives the library a quiet counterpoint to the hall",
    ],
    // Extra project — pin-sourced cover, general pool for supporting shots
    coverImage: works1,
    images: [background1, background2, background3, photo1, photo2, photo3],
  },
  {
    id: 6,
    slug: "harmoni-community-hall",
    name: "Harmoni Community Hall",
    category: "Community",
    location: "Nakuru, Kenya",
    year: "2023",
    status: "Completed",
    size: "620 m²",
    tags: [
      { id: 1, name: "Community" },
      { id: 2, name: "620 m²" },
      { id: 3, name: "Stone & Timber" },
    ],
    summary:
      "A modest rural community hall and market shelter built from locally sourced stone and timber, designed to expand in phases as the community grows.",
    narrative:
      "Built for a self-organised farmers' cooperative outside Nakuru, Harmoni Community Hall had to do a lot with very little: a market shelter on weekdays, a hall for meetings and celebrations on weekends, and a structure simple enough for the local building crew to construct and later extend themselves. Stone for the plinth and walls came from a quarry within walking distance; the roof structure was designed in repeatable bays so a second and third bay can be added later without redesigning the building.",
    details: [
      "Structural bays repeat so the hall can be extended without a full redesign",
      "Stone and timber sourced within a short distance of the site",
      "Deep verandahs double the hall's usable space during market days",
    ],
    coverImage: pin2,
    images: [photo1, photo2, photo3, background1, background2, background3],
  },
  {
    id: 7,
    slug: "skylattice-residence",
    name: "Skylattice Residence",
    category: "Residential",
    location: "Karen, Nairobi",
    year: "2024",
    status: "Completed",
    size: "540 m²",
    tags: [
      { id: 1, name: "Residential" },
      { id: 2, name: "540 m²" },
      { id: 3, name: "Aluminium & Glass" },
    ],
    summary:
      "A glazed hillside residence wrapped in a perforated aluminium brise-soleil that filters light into deep interior volumes while framing views toward the Ngong Hills.",
    narrative:
      "Skylattice Residence sits on a steep plot overlooking the Ngong Hills, where uninterrupted glazing would have meant uninterrupted afternoon heat. A perforated aluminium lattice wraps the western and southern faces, casting a constantly shifting pattern of light across the interior while cutting direct solar gain by roughly half. Behind the lattice, the plan opens fully to the view, trusting the screen to do the work a smaller window would otherwise have to do alone.",
    details: [
      "Perforated aluminium brise-soleil cuts direct solar gain on exposed facades",
      "Full-height glazing behind the lattice preserves uninterrupted hill views",
      "Lattice panel density varies by orientation to balance daylight and heat gain",
    ],
    coverImage: pin3,
    images: [works1, works2, background2, background3, photo2, photo3],
  },
];

export const stats = [
  { label: "Years in Practice", value: 8, suffix: "+" },
  { label: "Projects Delivered", value: 42, suffix: "+" },
  { label: "Countries Worked In", value: 4, suffix: "" },
  { label: "Design Awards", value: 3, suffix: "" },
];

export const education = [
  {
    title: "Bachelor of Architecture (B.Arch)",
    org: "University of Nairobi",
    period: "2014 – 2019",
  },
  {
    title: "Postgraduate Diploma, Sustainable Design",
    org: "University of Cape Town",
    period: "2020",
  },
];

export const experience = [
  {
    title: "Principal Architect",
    org: "Studio Kiriinya",
    period: "2021 – Present",
  },
  {
    title: "Architectural Associate",
    org: "Triad Architects",
    period: "2019 – 2021",
  },
];

export const certifications = [
  "Registered Architect, Board of Registration of Architects & Quantity Surveyors (Kenya)",
  "LEED Green Associate",
  "Member, Architectural Association of Kenya",
];