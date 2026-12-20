import images from "../../lib/process-journal-images.json";
import { Picture } from "./figure";
import GalleryMotion from "./gallery-motion";

function GalleryImage({ slide, eager, scrollable }) {
  const meta = images[slide.slug];
  if (!meta) throw new Error(`Unknown image: ${slide.slug}`);
  const ratio = meta.width / meta.height;
  return (
    <div className={scrollable ? "swiper-slide j-slide" : "j-plate"} style={{ "--ar": ratio }}>
      <div className="j-slide-media">
        <Picture slug={slide.slug} alt={slide.alt} eager={eager} />
        {slide.marks ? (
          <div className="j-marks" aria-hidden="true">
            {slide.marks.map(([x, y], mark) => (
              <span className="j-mark" key={mark} style={{ "--x": `${x}%`, "--y": `${y}%` }}>
                {mark + 1}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className="j-slide-text">
        <p className="j-slide-title">{slide.title}</p>
        <p className="j-slide-note">{slide.note}</p>
        {slide.marks ? (
          <ol className="j-slide-legend">
            {slide.marks.map(([, , text], mark) => (
              <li key={mark}>
                <span className="j-mark" aria-hidden="true">
                  {mark + 1}
                </span>
                {text}
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </div>
  );
}

export function Gallery({ n, data, eager = false }) {
  if (!data) throw new Error(`Gallery for figure ${n} has no data`);
  const scrollable = data.slides.length >= 3;
  const items = data.slides.map((slide, index) => (
    <GalleryImage key={slide.slug} slide={slide} eager={eager && index < 2} scrollable={scrollable} />
  ));

  if (!scrollable) {
    return (
      <figure className="j-figure j-figure--wide" id={`figure-${n}`}>
        <figcaption>{data.caption}</figcaption>
        <div className="j-plates--row">{items}</div>
      </figure>
    );
  }

  return (
    <figure className="j-gallery" id={`figure-${n}`}>
      <figcaption>
        {data.caption}{" "}
        <span className="j-gallery-count">{data.slides.length} images</span>
      </figcaption>
      <GalleryMotion label={`${data.caption} ${data.slides.length} images`}>{items}</GalleryMotion>
    </figure>
  );
}
