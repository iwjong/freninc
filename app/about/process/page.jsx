import localFont from "next/font/local";
import { projects } from "../../../content/projects";
import { galleries } from "../../../lib/process-journal-galleries";
import Contents from "../../../components/journal/contents";
import { Picture } from "../../../components/journal/figure";
import { Gallery } from "../../../components/journal/gallery";
import { TimelineChart } from "../../../components/journal/charts";
import { HcaCase, StuderCase, TelfairCase, UvaCase } from "../../../components/journal/journal-cases";
import { Reading } from "../../../components/journal/journal-sources";
import { F, SectionHeading, sections, years } from "../../../components/journal/journal-shared";
import "./journal.css";

// Newsreader (SIL Open Font License) sets the long-form text. Söhne, the site family, sets labels, captions and data.
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-latin-opsz-normal.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--journal-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const title = "How a story becomes a place";

export const metadata = {
  title: `${title} | FREN Design Journal`,
  description:
    "From a painted lake at UVA Health Children’s to a submarine at Telfair Museums, the FREN team shares the drawings, tests and decisions behind four design stories.",
  alternates: { canonical: "/about/process" },
};

export default function Page() {
  return (
    <div className={`journal ${newsreader.variable}`}>
      <a className="j-skip" href="#article">
        Skip to the journal
      </a>

      <header className="j-masthead">
        <a className="j-masthead-logo" href="/" aria-label="FREN home">
          <img src="/assets/brand/logo.svg" alt="" width="95" height="30" />
        </a>
        <a className="j-masthead-back" href="/about">
          Back to About
        </a>
      </header>

      <main id="article">
        <article>
          <header className="j-head">
            <div>
              <h1>{title}</h1>
              <p className="j-dek">
                At FREN, we design the space, the artwork and the interactions as parts of one story.
                You choose where to begin and what to explore.
              </p>
            </div>
            <figure className="j-cover">
              <Picture
                slug="process-children-at-play"
                alt="Children and families exploring interactive projections, touchscreens and a play boat."
                eager
              />
            </figure>
          </header>

          <div className="j-body">
            <Contents sections={sections} />
            <div className="j-flow">
              <section aria-labelledby="aim">
                <SectionHeading id="aim" />
                <p>
                  Turn on the projector in the playroom at UVA Health Children’s and you can paddle a canoe down a river.
                  Turn it off and you’re looking across a quiet lake. We painted the water pale enough to take a projection
                  and brought the trees right up to its edge.
                </p>
                <p>
                  We start with something a visitor might do, then look for a story that belongs to the place.
                  Sometimes it gives us a whole route through a building. Sometimes it tells us where to stop drawing.
                </p>
                <p>
                  Looking through our drawings for hospitals and a children’s art museum, we found a scuba-diving dog,
                  a boat in a courtyard and two very different submarines. Each began with a question about what a
                  family would do there.
                </p>
                <Gallery n={F.story} data={galleries.story} eager />
              </section>

              <UvaCase />
              <StuderCase />
              <HcaCase />
              <TelfairCase />

              <section aria-labelledby="findings">
                <SectionHeading id="findings" />
                <p>
                  In {years.grove}, we had two forests on the drawing table. One wrapped around the playroom at
                  UVA Health Children’s. The other belonged to{" "}
                  <a className="j-ref" href="/projects#quiet-grove">Quiet Grove</a>, our concept for a digital museum.
                  In the playroom, a child’s movement changed the scene. In the museum studies, we drew the trees,
                  water and mountains on separate layers so each could move at its own pace.
                </p>
                <p>
                  In {years.studerIntensive}, we brought the Gulf Coast indoors with digital aquariums at Studer
                  Family Children’s Hospital in Pensacola. A year later, we made a submarine film for the
                  oncology unit. That same year in Savannah, we built a boat on dry land in the garden at
                  HCA Memorial Health.
                </p>
                <p>
                  From 2021 through 2024, we returned to the forest at UVA. It became a landmark on the seventh
                  floor and a place to look for hidden animals in patient rooms. In {years.observation}, we also
                  drew on familiar landmarks in Pensacola to help older adults find their way around the
                  observation unit at Ascension Sacred Heart.
                </p>
                <p>
                  Our work with Telfair Museums began in 2022 with a visual identity for the children’s museum
                  and a garden inspired by Impressionism. By {years.telfairMaritime}, the round pictures on the gallery wall had become portholes
                  for a voyage through William O. Golding’s maritime drawings.
                </p>
                <TimelineChart n={F.timeline} projects={projects} />
              </section>

              <Reading />

              <div className="j-next">
                <p>See the spaces behind these drawings.</p>
                <div className="j-actions">
                  <a className="j-button j-button--solid" href="/projects">
                    View projects
                  </a>
                  <a className="j-button" href="/contact">
                    Start a project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>

      <footer className="j-footer">
        <p>© 2026 FREN Inc.</p>
        <ul>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/privacy-policy">Privacy policy</a>
          </li>
          <li>
            <a href="/terms-of-service">Terms of service</a>
          </li>
        </ul>
      </footer>
    </div>
  );
}
