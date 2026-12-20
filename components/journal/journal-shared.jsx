import { projects } from "../../content/projects";
import { yearRange } from "../../lib/process-journal-data";
import { galleries } from "../../lib/process-journal-galleries";

// Years come from the project list, so the journal and the projects page cannot disagree.
function span(ids) {
  const found = ids.flatMap((id) => {
    const project = projects.find((item) => item.id === id);
    if (!project) throw new Error(`Unknown project id: ${id}`);
    return yearRange(project.year);
  });
  const first = Math.min(...found);
  const last = Math.max(...found);
  return first === last ? String(first) : `${first}–${last}`;
}
export const years = {
  uva: span(["uva-therapeutic-playroom", "uva-wayfinding", "uva-experience-design"]),
  studer: span(["sfch-picu-pacu-family", "sfch-oncology", "ash-observation-unit"]),
  studerIntensive: span(["sfch-picu-pacu-family"]),
  observation: span(["ash-observation-unit"]),
  hca: span(["hca-healing-garden"]),
  telfair: span(["telfair-impressionism", "telfair-childrens-art-museum"]),
  telfairMaritime: span(["telfair-childrens-art-museum"]),
  grove: span(["quiet-grove"]),
};

export const sections = [
  { id: "aim", title: "A clearing in the forest", short: "The painted lake" },
  { id: "uva", title: "Two maps of the same room", short: "UVA Health Children’s", client: "UVA Health Children’s" },
  { id: "studer", title: "A dive that lasts 45 minutes", short: "Studer and Ascension", client: "Studer Family Children’s Hospital and Ascension Sacred Heart Pensacola" },
  { id: "hca", title: "A boat you can see from the corridor", short: "HCA Memorial Health", client: "HCA Memorial Health, Savannah" },
  { id: "telfair", title: "What stays when the art changes?", short: "Telfair Museums", client: "Telfair Children’s Art Museum" },
  { id: "findings", title: "FREN’s project history", short: "Project history" },
  { id: "reading", title: "Notes and further reading", short: "Further reading" },
];

// Keep the original figure anchors stable even when the story changes order.
export const F = {
  story: 1,
  uvaResearch: 6,
  plants: 7,
  uvaDesign: 8,
  lighting: 9,
  uvaWayConcept: 10,
  zoneRooms: 11,
  uvaWaySigns: 12,
  studerDrawings: 13,
  studerApp: 14,
  observation: 15,
  observationRooms: 16,
  hcaDrawings: 17,
  hcaBuild: 18,
  telfairIdentity: 19,
  telfairDrawings: 20,
  timeline: 21,
  uvaWayStudies: 22,
  uvaWayDoors: 23,
  uvaRoom4250: 24,
  uvaLighting: 26,
  telfairMaritime: 27,
};

for (const key of Object.keys(galleries)) {
  if (!F[key]) throw new Error(`Gallery without an anchor: ${key}`);
}

export function SectionHeading({ id }) {
  const section = sections.find((item) => item.id === id);
  return (
    <h2 id={id}>
      {section.client && <span className="j-kicker">{section.client} · {years[id]}</span>}
      {section.title}
    </h2>
  );
}

export function ProjectLinks({ ids }) {
  return (
    <div className="j-projects">
      <span>Explore the work</span>
      {ids.map((id) => {
        const project = projects.find((item) => item.id === id);
        if (!project) throw new Error(`Unknown project id: ${id}`);
        return (
          <a key={id} className="j-ref" href={`/projects#${id}`}>
            {project.title} <span aria-hidden="true">↗</span>
          </a>
        );
      })}
    </div>
  );
}
