import SitePage from "../components/site-page";
import StructuredData from "../components/structured-data";
import { inProgress, projects } from "../content/projects";
import { studioEmail } from "../lib/inquiry";
import { readPage } from "../lib/read-page";
import { renderHome } from "../lib/render-home";
import { pageMetadata, siteDescription, siteName, siteUrl, studio } from "../lib/site";
import "./home.css";

export const metadata = pageMetadata({
  path: "/",
  title: `${siteName} | Experience design agency in Savannah, GA`,
  description: siteDescription,
  image: {
    url: "/assets/projects/tcam-maritime/hero-desktop.jpg",
    alt: "FREN’s maritime exhibition design for Telfair Children’s Art Museum.",
  },
});

const homeStructuredData = {
  "@graph": [
    {
      ...studio,
      alternateName: "FREN",
      description: siteDescription,
      email: studioEmail,
      address: {
        "@type": "PostalAddress",
        streetAddress: "10230 Ford Ave, Suite 202",
        addressLocality: "Richmond Hill",
        addressRegion: "GA",
        postalCode: "31324",
        addressCountry: "US",
      },
    },
    {
      "@type": "WebSite",
      name: siteName,
      alternateName: "FREN",
      url: siteUrl,
      publisher: { "@id": studio["@id"] },
    },
  ],
};

export default async function Page() {
  const home = renderHome(projects, inProgress);
  const html = (await readPage("home"))
    .replace("<!-- home-hero -->", home.hero)
    .replaceAll("<!-- home-category-projects -->", home.projectsCategory)
    .replaceAll("<!-- home-category-progress -->", home.progressCategory);
  return (
    <>
      <StructuredData data={homeStructuredData} />
      <SitePage html={html} />
    </>
  );
}
