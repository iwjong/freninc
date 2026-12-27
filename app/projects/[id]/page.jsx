import { notFound } from "next/navigation";
import SitePage from "../../../components/site-page";
import StructuredData from "../../../components/structured-data";
import { allProjects, inProgress } from "../../../content/projects";
import { readSiteFrame } from "../../../lib/read-page";
import { renderProjects } from "../../../lib/render-projects";
import { pageMetadata, projectCover, projectStructuredData, siteName } from "../../../lib/site";
import "../projects.css";

export function generateStaticParams() {
  return allProjects.map(({ id }) => ({ id }));
}

function findProject(id) {
  const project = allProjects.find((item) => item.id === id);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }) {
  const project = findProject((await params).id);
  const { src, width, height, alt } = projectCover(project);
  return pageMetadata({
    path: `/projects/${project.id}`,
    title: `${project.searchTitle} | ${siteName}`,
    description: project.description,
    image: { url: src, width, height, alt },
  });
}

export default async function Page({ params }) {
  const project = findProject((await params).id);
  const next = allProjects[(allProjects.indexOf(project) + 1) % allProjects.length];
  return (
    <SitePage frame={await readSiteFrame()} activePath="/projects">
      <StructuredData data={projectStructuredData(project)} />
      <article className="projects-page project-detail fill-remaining-screen">
        <div className="container project-return">
          <a href={`/projects#${project.id}`}><span aria-hidden="true">←</span> All projects</a>
          {inProgress.includes(project) && <span>In progress</span>}
        </div>
        <ul dangerouslySetInnerHTML={{ __html: renderProjects([project], 1) }} />
        <nav className="container project-next" aria-label="Next project">
          <a href={`/projects/${next.id}`}>
            <span>Next project</span>
            {next.title} <span aria-hidden="true">→</span>
          </a>
        </nav>
      </article>
    </SitePage>
  );
}
