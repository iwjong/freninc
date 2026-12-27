function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

// Keep editorial nonbreaking phrases together only in the mobile layout.
function projectCopy(value) {
  return escapeHtml(value).replace(/\S+(?:\u00a0\S+)+/g, (phrase) =>
    `<span class="title-phrase">${phrase.replaceAll("\u00a0", " ")}</span>`
  );
}

// Every slide sits in one of two frames, so a gallery reads as a single row: 4:3 for landscape images and 3:4 for upright ones.
// The image fills its frame and is cropped around its center; projects.css sets the fit and the exceptions.
function frameSize({ width, height }) {
  return width >= height ? { width: 4, height: 3 } : { width: 3, height: 4 };
}

function slide(item, size, index, eager) {
  const { src, alt } = item;
  const style = mediaStyleFromSize(size.width, size.height);
  if (src.endsWith(".mp4")) {
    return `<li class="swiper-slide radius relative w-auto overflow-hidden" data-swiper-slide-index="${index}"><video class="media-video" loop muted playsinline preload="none" src="${escapeHtml(src)}" style="${style}" type="video/mp4">Your browser does not support the video tag.</video></li>`;
  }
  const loading = eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy" fetchpriority="low"';
  const image = `<div class="media-image relative${item.caption ? " radius overflow-hidden" : ""}" style="${style}"><div style="overflow:hidden;position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;max-height:none"><picture><source media="(max-width: 639px)" type="image/webp" srcset="/mobile${escapeHtml(src)}.webp"/><img width="${item.width}" height="${item.height}" alt="${escapeHtml(alt)}" decoding="async" ${loading} src="${escapeHtml(src)}" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;max-height:none"/></picture></div></div>`;
  const content = item.caption ? `<figure>${image}<figcaption class="project-image-caption">${escapeHtml(item.caption)}</figcaption></figure>` : image;
  return `<li class="swiper-slide${item.caption ? "" : " radius"} relative w-auto overflow-hidden" data-swiper-slide-index="${index}">${content}</li>`;
}

function mediaStyleFromSize(width, height) {
  const mob = (width / height) * 200;
  const format = (value) => String(Math.round(value * 1e5) / 1e5);
  return `--media-width-mob:${format(mob)};--media-width-tab:${format(mob * 2)};--media-width-des:${format(mob * 3.4)}`;
}

function fact(label, value) {
  return `<p class="fact-row"><span class="fact-label">${escapeHtml(label)}</span><span>${escapeHtml(value)}</span></p>`;
}

function renderProject(project, index, headingLevel) {
  const title = escapeHtml(project.title).replace(/: (.+)$/, ': <span class="title-phrase">$1</span>');
  const detail = headingLevel === 1;
  const name = `<span class="brand">${title}</span>`;
  const heading = detail ? name : `<a href="/projects/${escapeHtml(project.id)}">${name}&nbsp;<span aria-hidden="true">↗</span></a>`;
  const theme = project.theme ? `<p class="project-theme body-small text-grey-100">${projectCopy(project.theme)}</p>` : "";
  const note = project.note ? `<p class="body-small media-note">${escapeHtml(project.note)}</p>` : "";
  const facts = [
    project.client ? fact("Client", project.client) : "",
    project.illustration ? fact("Illustration", project.illustration) : "",
    fact("Service", project.service),
    project.year ? fact("Year", project.year) : "",
  ].join("");
  const sizes = project.media.map(frameSize);
  const widestRatio = Math.max(1, ...sizes.map(({ width, height }) => width / height));
  // A portrait opening frame leaves most of the second image visible on phones.
  const aboveFold = index === 0 && headingLevel !== 3;
  const eagerCount = aboveFold ? (sizes[0].width < sizes[0].height ? 2 : 1) : 0;
  const slides = project.media.map((item, i) => slide(item, sizes[i], i, i < eagerCount)).join("");
  const inquiry = project.inquiryTopic ? `<a class="project-inquiry-link cta-small" href="/contact?topic=${encodeURIComponent(project.inquiryTopic)}">Ask about this project<span class="sr-only">: ${escapeHtml(project.title)}</span></a>` : "";
  return `<li class="project-item overflow-hidden" id="${escapeHtml(project.id)}">
    <div class="container">
     <div class="project-heading flex justify-between">
      <div class="project-title">
       <h${headingLevel}>${heading}</h${headingLevel}>
       ${theme}
      </div>
      ${detail ? "" : `<button type="button" aria-label="View project details: ${escapeHtml(project.title)}" aria-controls="details-${escapeHtml(project.id)}" aria-expanded="false" class="cta-small body">
       <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M1 8h14"/><path class="project-toggle-vertical" d="M8 1v14"/>
       </svg>
      </button>`}
     </div>
     ${note}
     <div class="reference-details"${detail ? "" : " hidden"} id="details-${escapeHtml(project.id)}">
      <div class="project-details site-grid grid-flow-row-dense">
       <div class="listed-details">${facts}</div>
       <div class="project-description"><p>${projectCopy(project.summary)}</p>${inquiry}</div>
      </div>
     </div>
    </div>
    <div class="project-images" style="--gallery-widest-ratio:${widestRatio}">
     <div class="swiper container"><ul class="swiper-wrapper">${slides}</ul><button aria-label="Previous slide" class="nav-button hidden xl:block prev" type="button"></button><button aria-label="Next slide" class="nav-button hidden xl:block next" type="button"></button></div>
     ${project.media.length > 1 ? '<div class="gallery-progress container" aria-hidden="true"><span></span></div>' : ""}
    </div>
   </li>`;
}

export function renderProjects(projects, headingLevel = 2) {
  return projects.map((project, index) => renderProject(project, index, headingLevel)).join("");
}
