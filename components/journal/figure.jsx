import images from "../../lib/process-journal-images.json";

const base = "/assets/about/process/detail";

// Lazy images can use their measured width. Otherwise use the journal's maximum image heights.
function pictureSizes({ width, height }, eager) {
  const ratio = width / height;
  return `${eager ? "" : "auto, "}(min-width: 640px) ${Math.ceil(300 * ratio)}px, min(${Math.ceil(216 * ratio)}px, calc(100vw - 60px))`;
}

// A drawing on a white ground melts into the page. An image with a ground of its own ("plate") gets a hairline.
export function Picture({ slug, alt, eager = false }) {
  const meta = images[slug];
  if (!meta) throw new Error(`Unknown image: ${slug}`);
  // Images shared with About and Projects use the original JPEGs directly.
  const file = (width) => `${meta.base ?? base}/${meta.file ?? slug}-${meta.names?.[width] ?? width}.webp`;
  return (
    <img
      className={meta.ground === "plate" ? "j-img j-img--plate" : "j-img"}
      src={meta.src ?? file(meta.widths.at(-1))}
      srcSet={meta.widths?.map((width) => `${file(width)} ${width}w`).join(", ")}
      sizes={meta.widths ? pictureSizes(meta, eager) : undefined}
      width={meta.width}
      height={meta.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

export function Figure({ n, size = "text", caption, children }) {
  return (
    <figure className={`j-figure j-figure--${size}`} id={`figure-${n}`}>
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Images in a row share one height. Each can carry its own caption.
function PlateRow({ items, eager }) {
  return (
    <div className="j-plates--row">
      {items.map((item) => (
        <figure className="j-plate" key={item.slug} style={{ "--ar": images[item.slug].width / images[item.slug].height }}>
          <Picture slug={item.slug} alt={item.alt} eager={eager} />
          {item.caption && <figcaption>{item.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export function Plates({ columns = 2, items, eager = false }) {
  if (columns === 1) {
    return (
      <div className="j-plates">
        {items.map((item) => (
          <Picture key={item.slug} slug={item.slug} alt={item.alt} eager={eager} />
        ))}
      </div>
    );
  }
  if (columns === 2 && items.length > 2) {
    return (
      <div className="j-plates">
        <PlateRow items={items.slice(0, 2)} eager={eager} />
        <PlateRow items={items.slice(2)} eager={eager} />
      </div>
    );
  }
  return (
    <div className="j-plates">
      <PlateRow items={items} eager={eager} />
    </div>
  );
}
