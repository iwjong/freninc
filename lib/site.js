export const siteUrl = "https://freninc.com/";
export const siteName = "FREN Inc.";
export const siteDescription = "FREN is an experience design agency in Savannah, Georgia. We create exhibitions, wayfinding, public art and interactive spaces with people in mind.";

export const studio = {
  "@type": "Organization",
  "@id": `${siteUrl}#organization`,
  name: siteName,
  url: siteUrl,
};

export function projectCover(project) {
  return project.media.find(({ width, height }) => width > height) ?? project.media[0];
}

export function projectStructuredData(project) {
  return {
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: new URL(`/projects/${project.id}`, siteUrl).href,
    image: new URL(projectCover(project).src, siteUrl).href,
    creator: studio,
  };
}

const studioImage = {
  url: "/assets/home/about.jpg",
  width: 1585,
  height: 992,
  alt: "The FREN design team reviewing a projected floor plan together.",
};

export function pageMetadata({ path, title, description, image = studioImage, type = "website" }) {
  const url = new URL(path, siteUrl).href;
  const images = [{ ...image, url: new URL(image.url, siteUrl).href }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, siteName, locale: "en_US", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
