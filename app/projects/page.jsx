import SitePage from "../../components/site-page";
import StructuredData from "../../components/structured-data";
import { inProgress, projects } from "../../content/projects";
import { readPage } from "../../lib/read-page";
import { renderProjects } from "../../lib/render-projects";
import { pageMetadata, siteUrl, studio } from "../../lib/site";
import "./projects.css";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Experience design projects | FREN Inc.",
  description: "See FREN's exhibitions, wayfinding and interactive spaces, including work for Telfair Museums and UVA Health Children's.",
  image: {
    url: "/assets/projects/quiet-grove/gallery-01.jpg",
    width: 1672,
    height: 941,
    alt: "Quiet Grove museum concept with an illustrated pond on a curved screen.",
  },
});

const portfolio = {
  "@type": "ItemList",
  name: "FREN experience design projects",
  url: metadata.alternates.canonical,
  itemListElement: [...projects, ...inProgress].map((project, index) => {
    const cover = project.media[0];
    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        url: `${metadata.alternates.canonical}#${project.id}`,
        image: new URL(typeof cover === "string" ? cover : cover.src, siteUrl).href,
        creator: studio,
      },
    };
  }),
};

export default async function Page() {
  const page = await readPage("projects");
  const contact = inProgress.length
    ? ""
    : `<p class="body copy-lead"><a class="cta-small" href="/contact">Ask about current work</a></p>`;
  const html = page
    .replace("<!-- project-list -->", renderProjects(projects))
    .replace("<!-- in-progress-list -->", renderProjects(inProgress, 3))
    .replace("<!-- in-progress-contact -->", contact);
  return (
    <>
      <StructuredData data={portfolio} />
      <SitePage html={html} />
    </>
  );
}
