"use client";

import { useEffect, useRef } from "react";
import { initContactForm } from "./contact-form";
import { attachGalleryProgress } from "./gallery-progress";
import "lenis/dist/lenis.css";

export default function SitePage({ html, frame, activePath, children }) {
  const root = useRef(null);

  useEffect(() => {
    const page = root.current;
    const controller = new AbortController();
    const listen = (element, event, callback) => element.addEventListener(event, callback, { signal: controller.signal });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cookie = page.querySelector(".cookie-bar-wrapper");
    try { cookie.hidden = localStorage.getItem("reference-cookie-dismissed") === "true"; } catch {}
    listen(cookie.querySelector("button"), "click", () => {
      cookie.hidden = true;
      try { localStorage.setItem("reference-cookie-dismissed", "true"); } catch {}
    });
    // Images fade in when they arrive instead of popping in. The fade ends at the image's own opacity
    // (the focus photos sit at .38), so only its start is given.
    const settleImage = ({ target }) => {
      if (target.tagName !== "IMG" || !target.style.opacity) return;
      target.style.opacity = "";
      target.animate({ opacity: 0, offset: 0 }, { duration: 500, easing: "ease-out" });
    };
    if (!reducedMotion) {
      page.querySelectorAll('img[loading="lazy"]').forEach((image) => { if (!image.complete) image.style.opacity = "0"; });
      // load and error do not bubble, so they are caught on the way down.
      for (const event of ["load", "error"]) page.addEventListener(event, settleImage, { capture: true, signal: controller.signal });
    }

    // Sections that start below the fold rise into place the first time they are scrolled into view.
    const revealObserver = reducedMotion ? null : new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (isIntersecting) {
          revealObserver.unobserve(target);
          if (!target.style.opacity) continue;
          target.style.opacity = "";
          target.animate([{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }], { duration: 900, easing: "cubic-bezier(.22, 1, .36, 1)" });
        } else if (boundingClientRect.top >= window.innerHeight) target.style.opacity = "0";
        else revealObserver.unobserve(target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    // The project list is one long section, so there each project is revealed on its own.
    // Keep long reading sections in place for searches and anchor links.
    page.querySelectorAll("main section, .project-item").forEach((block) => {
      if (!block.querySelector(".project-item") && !block.closest(".legal-page, .journal")) revealObserver?.observe(block);
    });

    // Wheel and trackpad scrolling ease to a stop (Lenis). Touch keeps the device's own momentum scrolling.
    let lenis;
    if (!reducedMotion) {
      import("lenis").then(({ default: Lenis }) => {
        if (!controller.signal.aborted) lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true });
      }).catch((error) => console.error("Unable to start smooth scrolling", error));
    }

    const carousels = [];
    const mobile = window.matchMedia("(max-width: 639px)");
    const mouseNavigation = window.matchMedia("(hover: hover) and (pointer: fine)");
    const cardGalleries = ".about-team, .about-school-archive, .about-capabilities, .about-process, .focus-block, .category-list-block";
    const clickGalleries = `${cardGalleries}, .purpose-block`;
    const galleryDirection = (event, element, target = event.target) => {
      const button = target.closest(".nav-button");
      if (button) return button.classList.contains("prev") ? "prev" : "next";
      if (!element.swiper || !element.closest(clickGalleries)) return null;
      if (!mouseNavigation.matches || event.pointerType === "touch") return null;
      if (target.closest("a, button, summary, input, textarea, select")) return null;
      const bounds = element.getBoundingClientRect();
      return event.clientX < bounds.left + bounds.width / 2 ? "prev" : "next";
    };
    const canNavigate = (swiper, direction) => {
      if (!swiper?.initialized || !swiper.enabled || swiper.isLocked) return false;
      if (direction === "prev" ? !swiper.allowSlidePrev : !swiper.allowSlideNext) return false;
      return swiper.params.loop || swiper.params.rewind || !(direction === "prev" ? swiper.isBeginning : swiper.isEnd);
    };
    let swiperModules;
    const initCarousel = async (element) => {
      const hero = element.closest(".carousel-block");
      const purpose = element.closest(".purpose-block");
      const cardGallery = element.closest(cardGalleries);
      const slideCount = element.querySelectorAll(".swiper-slide").length;
      const initialSlide = hero ? Math.floor(Math.random() * slideCount) : 0;
      if (hero) {
        const image = element.querySelectorAll(".swiper-slide")[initialSlide]?.querySelector("img");
        if (image) { image.fetchPriority = "high"; image.loading = "eager"; }
      }
      swiperModules ??= import("./carousel");
      const { Swiper, A11y, Keyboard } = await swiperModules;
      if (controller.signal.aborted || (element === purposeGallery && !purposeStacked.matches)) return;
      // Every gallery loops and none moves by itself. Two slides cannot loop, so those rewind.
      const canLoop = slideCount > 2;
      const swiper = new Swiper(element, {
        modules: [A11y, Keyboard],
        slidesPerView: "auto",
        initialSlide,
        loop: canLoop,
        rewind: !canLoop,
        speed: reducedMotion ? 0 : 650,
        spaceBetween: purpose || cardGallery ? 16 : 0,
        breakpoints: purpose || cardGallery ? { 640: { spaceBetween: 24 } } : undefined,
        keyboard: { enabled: true, onlyInViewport: true },
        navigation: false,
        // On phones, fetch only the next swipe in each direction.
        lazyPreloadPrevNext: mobile.matches ? 1 : 2,
      });
      if (!hero) attachGalleryProgress(swiper);
      element.tabIndex = 0;
      element.setAttribute("role", "region");
      element.setAttribute("aria-label", hero ? "Featured work" : purpose ? "Our purpose" : cardGallery ? element.getAttribute("aria-label") : `${element.closest(".project-item").querySelector(".brand").textContent} gallery`);
      listen(element, "click", (event) => {
        if (!swiper.allowClick) return;
        const direction = galleryDirection(event, element);
        if (!direction || !canNavigate(swiper, direction) || window.getSelection()?.toString()) return;
        direction === "prev" ? swiper.slidePrev() : swiper.slideNext();
      });
      swiper.on("toEdge fromEdge lock unlock resize update enable disable", refreshCursor);
      refreshCursor(swiper);
      carousels.push(swiper);
    };
    const carouselObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        carouselObserver.unobserve(target);
        initCarousel(target).catch((error) => console.error("Unable to initialize gallery", error));
      }
    }, { rootMargin: mobile.matches ? "180px" : "400px" });
    // The purpose rows are a gallery only below 768px, where they would otherwise stack.
    // From there up they are a zigzag, so Swiper is removed again.
    const purposeGallery = page.querySelector(".purpose-block .swiper");
    const purposeStacked = window.matchMedia("(max-width: 767px)");
    const syncPurposeGallery = () => {
      if (purposeStacked.matches) return carouselObserver.observe(purposeGallery);
      carouselObserver.unobserve(purposeGallery);
      const swiper = purposeGallery.swiper;
      if (!swiper) return;
      swiper.destroy(true, true);
      purposeGallery.removeAttribute("tabindex");
    };
    // Journal galleries manage their own Swiper instances in GalleryMotion.
    page.querySelectorAll(".swiper:not(.j-gallery-track)").forEach((element) => { if (element !== purposeGallery) carouselObserver.observe(element); });
    if (purposeGallery) {
      syncPurposeGallery();
      listen(purposeStacked, "change", syncPurposeGallery);
    }

    // The purpose marks load their animation code when the section comes near the viewport.
    const purposeBlock = page.querySelector(".purpose-block");
    let stopPurposeMarks;
    const purposeObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      purposeObserver.disconnect();
      import("./purpose-marks").then(({ initPurposeMarks }) => {
        if (!controller.signal.aborted) stopPurposeMarks = initPurposeMarks(purposeBlock);
      }).catch((error) => console.error("Unable to animate the purpose marks", error));
    }, { rootMargin: "400px" });
    if (purposeBlock?.querySelector(".purpose-mark")) purposeObserver.observe(purposeBlock);

    // Service copy can make mobile cards taller than 4:3. Match the photo row
    // to that rendered height, including after font loading or viewport changes.
    const schoolGallery = page.querySelector(".about-school-gallery");
    const serviceCard = page.querySelector(".about-service-card");
    const schoolCardObserver = schoolGallery && serviceCard ? new ResizeObserver(([entry]) => {
      schoolGallery.style.setProperty("--about-school-card-height", `${entry.borderBoxSize[0].blockSize}px`);
      schoolGallery.swiper?.update();
    }) : null;
    if (schoolCardObserver) schoolCardObserver.observe(serviceCard, { box: "border-box" });

    // The SCAD photos are gray until hovered. Touch screens have no hover, so there the photo
    // crossing the middle of the screen is marked and shown in color (see about.css).
    const schoolCenterObserver = schoolGallery ? new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.classList.toggle("is-centered", isIntersecting);
    }, { rootMargin: "0px -50% 0px -50%" }) : null;
    schoolGallery?.querySelectorAll(".swiper-slide").forEach((slide) => schoolCenterObserver.observe(slide));

    page.querySelectorAll(".project-heading button").forEach((button) => {
      const details = document.getElementById(button.getAttribute("aria-controls"));
      let animation;
      listen(button, "click", () => {
        const opening = button.getAttribute("aria-expanded") !== "true";
        animation?.cancel();
        button.setAttribute("aria-expanded", String(opening));
        details.hidden = false;
        if (reducedMotion) details.hidden = !opening;
        else {
          const height = `${details.scrollHeight}px`;
          animation = details.animate(opening ? [{ height: "0px", opacity: 0 }, { height, opacity: 1 }] : [{ height, opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 500, easing: "ease" });
          animation.onfinish = () => { details.hidden = !opening; };
        }
      });
    });

    page.querySelectorAll(".site-link, .menu-links a").forEach((link) => {
      if (link.getAttribute("href") === (activePath ?? window.location.pathname)) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });

    const header = page.querySelector("header");
    const main = page.querySelector("main");
    const footer = page.querySelector("footer");
    const menu = page.querySelector("#mobile-menu");
    const menuButton = page.querySelector(".menu-button");
    const closeMenu = () => {
      menu.hidden = true;
      menuButton.classList.remove("menu-open");
      menuButton.setAttribute("aria-expanded", "false");
      main.inert = footer.inert = cookie.inert = false;
      document.body.style.overflow = "";
      lenis?.start();
      menuButton.focus({ preventScroll: true });
    };
    const openMenu = () => {
      main.inert = footer.inert = cookie.inert = true;
      document.body.style.overflow = "hidden";
      lenis?.stop();
      menu.hidden = false;
      menuButton.classList.add("menu-open");
      menuButton.setAttribute("aria-expanded", "true");
      menu.querySelector("a").focus();
    };
    listen(menuButton, "click", () => menu.hidden ? openMenu() : closeMenu());
    listen(menu, "click", (event) => { if (event.target.closest("a")) closeMenu(); });
    listen(document, "keydown", (event) => {
      if (menu.hidden) return;
      if (event.key === "Escape") closeMenu();
      if (event.key === "Tab") {
        const focusable = [...header.querySelectorAll('a[href], button:not([disabled])')].filter((node) => node.getClientRects().length);
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    listen(window, "resize", () => { if (!menu.hidden && window.innerWidth >= 640) closeMenu(); });

    const inquiryForm = page.querySelector('[data-inquiry-form]');
    if (inquiryForm) initContactForm(inquiryForm, controller.signal);

    const cursor = document.createElement("div");
    cursor.className = "reference-arrow-cursor";
    cursor.setAttribute("aria-hidden", "true");
    const cursorArrow = document.createElement("img");
    cursorArrow.src = "/assets/brand/gallery-arrow.svg";
    cursorArrow.alt = "";
    cursor.append(cursorArrow);
    page.append(cursor);
    let cursorGallery;
    let cursorEvent;
    const hideCursor = () => {
      cursor.style.display = "none";
      cursor.classList.remove("is-pressed");
      if (cursorGallery) delete cursorGallery.dataset.navigationDirection;
      cursorGallery = cursorEvent = null;
    };
    const updateCursor = (event, target = event.target) => {
      if (!mouseNavigation.matches || event.pointerType !== "mouse") return hideCursor();
      const gallery = target?.closest(".swiper");
      const direction = gallery && galleryDirection(event, gallery, target);
      if (!direction) return hideCursor();
      if (cursorGallery && cursorGallery !== gallery) delete cursorGallery.dataset.navigationDirection;
      cursorGallery = gallery;
      cursorEvent = event;
      gallery.dataset.navigationDirection = direction;
      cursor.style.display = "grid";
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.dataset.direction = direction;
      cursor.toggleAttribute("data-blocked", !canNavigate(gallery.swiper, direction));
      cursor.classList.toggle("is-pressed", Boolean(event.buttons & 1));
    };
    function refreshCursor(swiper) {
      if (cursorGallery !== swiper.el) return;
      const { clientX, clientY } = cursorEvent;
      updateCursor(cursorEvent, document.elementFromPoint(clientX, clientY));
    }
    listen(page, "pointerover", updateCursor);
    listen(page, "pointermove", updateCursor);
    listen(page, "pointerleave", hideCursor);
    listen(page, "pointerdown", updateCursor);
    listen(window, "pointerup", (event) => { if (cursorGallery) updateCursor(event); });
    listen(window, "pointercancel", hideCursor);
    listen(window, "blur", hideCursor);
    listen(window, "scroll", hideCursor);

    const videos = page.querySelectorAll("video");
    const visibleVideos = new Set();
    const updateVideo = (video) => {
      video.muted = true;
      if (visibleVideos.has(video) && !document.hidden && !reducedMotion) video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleVideos.add(entry.target);
        else visibleVideos.delete(entry.target);
        updateVideo(entry.target);
      }
    });
    videos.forEach((video) => observer.observe(video));
    listen(document, "visibilitychange", () => videos.forEach(updateVideo));

    if (window.location.hash) {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target) requestAnimationFrame(() => target.scrollIntoView());
    }
    page.dataset.ready = "true";
    return () => {
      controller.abort();
      hideCursor();
      carouselObserver.disconnect();
      revealObserver?.disconnect();
      lenis?.destroy();
      purposeObserver.disconnect();
      stopPurposeMarks?.();
      schoolCardObserver?.disconnect();
      schoolCenterObserver?.disconnect();
      observer.disconnect();
      videos.forEach((video) => video.pause());
      carousels.forEach((swiper) => swiper.destroy(true, true));
      cursor.remove();
      document.body.style.overflow = "";
    };
  }, [html, frame, activePath]);

  if (frame) {
    return (
      <div ref={root}>
        <a className="site-skip" href="#main-content">Skip to content</a>
        <div className="site-frame-slot" dangerouslySetInnerHTML={{ __html: frame.header }} />
        <main id="main-content">{children}</main>
        <div className="site-frame-slot" dangerouslySetInnerHTML={{ __html: frame.footer }} />
      </div>
    );
  }

  return <div ref={root} dangerouslySetInnerHTML={{ __html: html }} />;
}
