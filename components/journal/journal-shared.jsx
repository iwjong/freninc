import { projects } from "../../content/projects";
import { yearRange } from "../../lib/process-journal-data";
import { galleries } from "../../lib/process-journal-galleries";
import { projectHref } from "../../lib/site";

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
  studerIntensive: span(["sfch-picu-pacu-family"]),
  observation: span(["ash-observation-unit"]),
  telfairMaritime: span(["telfair-childrens-art-museum"]),
};

export const sections = [
  { id: "storytelling", method: "Storytelling", title: "What might someone do here?" },
  { id: "spatial-design", method: "Spatial design", title: "What does a floor plan look like at eye level?" },
  { id: "lighting", method: "Lighting & controls", title: "How should the light change over a day?" },
  { id: "wayfinding", method: "Wayfinding", title: "What can you spot from down the hall?" },
  { id: "interaction", method: "Interaction design", title: "Who sets the pace?" },
  { id: "inclusion", method: "Inclusive design", title: "How many ways can you take part?" },
  { id: "identity", method: "Visual identity", title: "What stays familiar when the content changes?" },
  { id: "collaboration", method: "Collaboration", title: "Whose ideas shape the work?" },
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
  uvaWayStudies: 22,
  uvaWayDoors: 23,
  uvaRoom4250: 24,
  uvaLighting: 26,
  telfairMaritime: 27,
  telfairCharacters: 28,
  uvaWayGuidelines: 29,
  telfairPreview: 30,
};

for (const key of Object.keys(galleries)) {
  if (!F[key]) throw new Error(`Gallery without an anchor: ${key}`);
}

export function SectionHeading({ id }) {
  const section = sections.find((item) => item.id === id);
  return (
    <h2 id={id}>
      <span className="j-kicker">{section.method}</span>
      {section.title}
    </h2>
  );
}

export function ProjectLinks({ ids }) {
  return (
    <div className="j-projects">
      <span>{ids.length === 1 ? "Project example" : "Project examples"}</span>
      {ids.map((id) => {
        const project = projects.find((item) => item.id === id);
        if (!project) throw new Error(`Unknown project id: ${id}`);
        return (
          <a key={id} className="j-ref" href={projectHref(id)}>
            {project.title} <span aria-hidden="true">↗</span>
          </a>
        );
      })}
    </div>
  );
}
