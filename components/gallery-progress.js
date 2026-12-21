// Keep a short mark visible even at the beginning of a rail.
export function setGalleryProgress(fill, progress) {
  const fraction = Math.min(1, Math.max(0, progress || 0));
  fill.style.transform = `scaleX(${0.08 + 0.92 * fraction})`;
}

// Swiper moves slides in the DOM when it loops. Use their original order, and
// interpolate between adjacent slide positions while the pointer is down.
function loopProgress(swiper) {
  const { slides, slidesGrid, realIndex, translate } = swiper;
  const last = slides.length - 1;
  if (!swiper.touchEventsData.isTouched) return realIndex / last;

  const offset = -translate;
  const next = slidesGrid.findIndex((x) => x > offset);
  if (next <= 0) return realIndex / last;
  const start = slidesGrid[next - 1];
  const fraction = (offset - start) / (slidesGrid[next] - start);
  const from = Number(slides[next - 1].dataset.swiperSlideIndex);
  const to = Number(slides[next].dataset.swiperSlideIndex);
  return (from + (to - from) * fraction) / last;
}

export function attachGalleryProgress(swiper) {
  // Project rails render the line with the page, before Swiper loads.
  let bar = swiper.el.nextElementSibling;
  if (!bar?.matches(".gallery-progress")) {
    bar = document.createElement("div");
    bar.className = "gallery-progress gallery-progress--in-gap";
    bar.setAttribute("aria-hidden", "true");
    bar.append(document.createElement("span"));
    swiper.el.after(bar);
    swiper.on("beforeDestroy", () => bar.remove());
  }
  const fill = bar.firstElementChild;

  const update = () => {
    bar.hidden = swiper.isLocked || !swiper.enabled || swiper.slides.length < 2;
    if (!bar.hidden) setGalleryProgress(fill, swiper.params.loop ? loopProgress(swiper) : swiper.progress);
  };
  update();
  swiper.on("setTranslate realIndexChange resize update lock unlock enable disable", update);
}
