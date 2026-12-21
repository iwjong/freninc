"use client";

import { useEffect, useRef, useState } from "react";
import { setGalleryProgress } from "../gallery-progress";

// The moving part of a gallery. Without script the row scrolls sideways on its own; with script it becomes the same
// Swiper slider the rest of the site uses: drag, swipe, a sideways trackpad gesture, the two buttons, or the arrow keys.
function Arrow() {
  return (
    <svg viewBox="0 0 100 82.37" width="16" height="13.18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M97.64,35.43L64.72,2.51c-3.07-3.23-8.17-3.36-11.39-.29-3.23,3.06-3.36,8.17-.29,11.39q.13.15.28.29l19.46,19.43H8.06c-4.45,0-8.06,3.61-8.06,8.06s3.61,8.06,8.06,8.06h64.54l-19.28,19.31c-3.07,3.22-2.94,8.33.29,11.39,3.11,2.96,8,2.96,11.11,0l32.92-32.92c1.52-1.51,2.37-3.56,2.36-5.7,0-.07,0-.14,0-.2,0-.07,0-.14,0-.2C100,38.99,99.15,36.94,97.64,35.43Z"
      />
    </svg>
  );
}

export default function GalleryMotion({ label, children }) {
  const track = useRef(null);
  const bar = useRef(null);
  const slider = useRef(null);
  const [state, setState] = useState({ ready: false, start: true, end: false, locked: false });

  useEffect(() => {
    const element = track.current;
    if (!element) return undefined;
    let cancelled = false;

    const start = async () => {
      const { Swiper, A11y, Mousewheel } = await import("./gallery-swiper");
      if (cancelled || slider.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const report = (swiper) => {
        if (bar.current) setGalleryProgress(bar.current, swiper.progress);
        setState((previous) => {
          const next = { ready: true, start: swiper.isBeginning, end: swiper.isEnd, locked: swiper.isLocked };
          return previous.ready === next.ready && previous.start === next.start && previous.end === next.end && previous.locked === next.locked
            ? previous
            : next;
        });
      };
      slider.current = new Swiper(element, {
        modules: [A11y, Mousewheel],
        slidesPerView: "auto",
        spaceBetween: 16,
        breakpoints: { 640: { spaceBetween: 24 } },
        speed: reduce ? 0 : 650,
        grabCursor: true,
        watchOverflow: true,
        watchSlidesProgress: true,
        lazyPreloadPrevNext: 2,
        // Captions stay selectable: a drag that starts on text does not move the row.
        noSwiping: true,
        noSwipingClass: "j-slide-text",
        mousewheel: { forceToAxis: true, releaseOnEdges: true },
        a11y: { enabled: true, slideRole: "group", slideLabelMessage: "Image {{index}} of {{slidesLength}}" },
        on: { afterInit: report, progress: report, slideChange: report, resize: report, lock: report, unlock: report },
      });
    };

    // A gallery starts its slider shortly before it scrolls into view, so a long page does not start them all at once.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          start();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      slider.current?.destroy(true, true);
      slider.current = null;
    };
  }, []);

  const onKeyDown = (event) => {
    const swiper = slider.current;
    if (!swiper || event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight") swiper.slideNext();
    else if (event.key === "ArrowLeft") swiper.slidePrev();
    else if (event.key === "Home") swiper.slideTo(0);
    else if (event.key === "End") swiper.slideTo(swiper.slides.length - 1);
    else return;
    event.preventDefault();
  };

  const usable = state.ready && !state.locked;
  return (
    <>
      <div className={usable ? "j-gallery-nav is-ready" : "j-gallery-nav"}>
        <button
          type="button"
          className="j-gallery-button j-gallery-button--previous"
          aria-label="Previous image"
          disabled={!usable || state.start}
          onClick={() => slider.current?.slidePrev()}
        >
          <Arrow />
        </button>
        <button
          type="button"
          className="j-gallery-button"
          aria-label="Next image"
          disabled={!usable || state.end}
          onClick={() => slider.current?.slideNext()}
        >
          <Arrow />
        </button>
      </div>
      <div className="swiper j-gallery-track" ref={track} role="region" aria-label={label} tabIndex={state.locked ? -1 : 0} onKeyDown={onKeyDown}>
        <div className="swiper-wrapper">{children}</div>
      </div>
      <div className={`gallery-progress j-gallery-bar${usable ? " is-ready" : ""}`} aria-hidden="true">
        <span ref={bar} />
      </div>
    </>
  );
}
