import { siteUrl } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const paths = ["/", "/about", "/about/process", "/projects", "/contact", "/privacy-policy", "/terms-of-service"];
  return paths.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
