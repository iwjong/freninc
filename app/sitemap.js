import { allProjects } from "../content/projects";
import { siteUrl } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const paths = ["/", "/about", "/about/process", "/projects", "/contact", "/privacy-policy", "/terms-of-service"];
  paths.push(...allProjects.map(({ id }) => `/projects/${id}`));
  return paths.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
