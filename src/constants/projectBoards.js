/**
 * projectBoards.js
 * ------------------------------------------------------------------
 * Sample data for ProjectBoard.jsx, now exercising every feature the
 * component supports — icons, sequence arrows, a floating tag, and a
 * full dark-theme page-half — mapped to the three boards in the
 * reference image.
 *
 * Replace every caption-only image slot with a real `src` once you
 * have the asset. Replace copy with your own project narrative.
 * ------------------------------------------------------------------
 */

export const projectBoards = [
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
        groups: [{ images: [{ caption: "Site Context" }, { caption: "Concept Diagram" }] }],
        feature: { caption: "Massing Render", aspect: "wide" },
      },
      {
        icon: "compass",
        groups: [
          {
            images: [
              { caption: "Form Study 01" },
              { caption: "Form Study 02" },
              { caption: "Form Study 03" },
            ],
          },
        ],
        feature: { caption: "Interior View", aspect: "wide" },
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
          { images: [{ caption: "Podium Floor Plan" }, { caption: "Typical Floor Plan" }] },
          {
            images: [{ caption: "Tower Floor Plan" }, { caption: "Roof Floor Plan" }],
            sequence: true,
            sequenceLabel: "Typical \u2192 Tower",
          },
        ],
        feature: { caption: "Tower Elevation Render", aspect: "tall" },
      },
      {
        feature: { caption: "Atrium Interior Photo", aspect: "wide" },
        groups: [{ images: [{ caption: "Site Plan" }, { caption: "Ground Floor Plan" }] }],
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
              { caption: "Pedestrian Flow" },
              { caption: "Daily Rhythm" },
              { caption: "Street Life" },
            ],
          },
        ],
        feature: { caption: "Long Section Render", aspect: "panorama" },
      },
      {
        groups: [
          {
            images: [
              { caption: "Master Plan" },
              { caption: "B2 Floor Plan" },
              { caption: "1F Floor Plan" },
              { caption: "2F Floor Plan" },
            ],
          },
        ],
        feature: { caption: "Concourse Render", aspect: "panorama" },
      },
    ],
  },
];
