import SitePage from "../../../components/site-page";
import StructuredData from "../../../components/structured-data";
import { readSiteFrame } from "../../../lib/read-page";
import { galleries } from "../../../lib/process-journal-galleries";
import { pageMetadata, studio } from "../../../lib/site";
import Contents from "../../../components/journal/contents";
import { Picture } from "../../../components/journal/figure";
import { Gallery } from "../../../components/journal/gallery";
import { InclusiveDesign, InteractionDesign, LightingDesign, SpatialDesign, VisualIdentity, Wayfinding } from "../../../components/journal/journal-cases";
import { F, SectionHeading, sections } from "../../../components/journal/journal-shared";
import "../../split-page.css";
import "./journal.css";

const title = "How a story becomes a place";

export const metadata = pageMetadata({
  path: "/about/process",
  type: "article",
  title: `${title} | FREN Design Journal`,
  description:
    "Explore how FREN uses storytelling, lighting, wayfinding and interactive technology to design spaces. See sketches, prototypes and installations from our work.",
  image: {
    url: "/assets/home/process.jpg",
    width: 1216,
    height: 860,
    alt: "Design workshops, children’s drawings, projection tests and installations on site.",
  },
});

const article = {
  "@type": "Article",
  headline: title,
  description: metadata.description,
  mainEntityOfPage: metadata.alternates.canonical,
  image: metadata.openGraph.images[0].url,
  author: studio,
  publisher: studio,
};

export default async function Page() {
  const frame = await readSiteFrame();
  return (
    <SitePage frame={frame} activePath="/about">
      <article className="journal split-page container">
        <StructuredData data={article} />
        <div className="split-layout">
          <div className="split-intro">
            <h1>{title}</h1>
            <p>
              At FREN, we ask what people want to do in a space. Their answers guide what we draw,
              build and program.
            </p>
            <Contents sections={sections} />
          </div>
          <div className="split-content j-flow">
            <section id="aim" aria-labelledby="storytelling">
              <SectionHeading id="storytelling" />
              <p>
                We sketch a moment in someone’s visit. A child picks up an imaginary paddle. Another
                settles in to watch. What would make the same room feel right for both of them?
              </p>
              <figure className="j-cover">
                <Picture
                  slug="process-children-at-play"
                  alt="Children and families exploring interactive projections, touchscreens and a play boat."
                  eager
                />
              </figure>
              <p>
                In a hospital playroom, we painted a quiet lake and brought the trees right up to its edge.
                We left the water pale enough to take a projection. Switch on the projector and the lake
                becomes a river you can paddle down.
              </p>
              <p>
                Sometimes a story tells an illustrator where to stop painting. Other times it gives a
                family a guide to follow through a building. These early drawings show a few ways in.
              </p>
              <Gallery n={F.story} data={galleries.story} eager />
            </section>

            <SpatialDesign />
            <LightingDesign />
            <Wayfinding />
            <InteractionDesign />
            <InclusiveDesign />
            <VisualIdentity />

            <section id="conclusion" aria-labelledby="collaboration">
              <SectionHeading id="collaboration" />
              <p>
                When we plan a space with you, we ask who will spend time there and what a day looks
                like for them. One day a child might want to steer the boat. The next, they might want
                to sit in the shade and watch.
              </p>
              <p className="j-takeaway">We measure a place by the choices it gives people.</p>
              <p>
                In the garden, families, clinicians and child life specialists helped us think through
                both choices. The route to the wheel mattered as much as the view from it. That’s how
                a filmmaker ended up working alongside the people designing the ramp.
              </p>
              <p>
                What we learn on one project changes the questions we ask on the next. Once we’d found
                a way to paddle down a river indoors, we wondered whether that river could also help
                a family find the right door.
              </p>
              <p>
                Your answers help us decide who belongs at the table, what to test first and which
                ideas to carry into the finished space.
              </p>
            </section>

            <div className="j-next">
              <p>What should people be able to do in your space that they can’t do today?</p>
              <div className="j-actions">
                <a className="cta-large cta-primary" href="/projects">
                  View projects
                </a>
                <a className="cta-large" href="/contact">
                  Start a project
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </SitePage>
  );
}
