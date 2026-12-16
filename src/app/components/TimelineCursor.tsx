"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-driven marker for the experience timeline. It glides down the
 * vertical line to whichever milestone is currently in view.
 *
 * Markers and the list stay server-rendered; this component only positions a
 * single decorative dot over them. Layout is measured once and re-measured on
 * resize, while scrolling only updates which marker is active.
 */
export default function TimelineCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const list = cursor?.closest<HTMLElement>("[data-timeline]");
    if (!cursor || !list) return;

    const markers = Array.from(
      list.querySelectorAll<HTMLElement>("[data-timeline-marker]"),
    );
    if (markers.length === 0) return;

    let points: { x: number; y: number; docY: number }[] = [];
    let activeIndex = 0;
    let scrollFrame = 0;
    let readyFrame = 0;
    let cancelled = false;

    const update = (force = false) => {
      if (points.length === 0) return;

      // The milestone nearest the upper-middle of the viewport is active.
      const referenceY = window.innerHeight * 0.55;
      let next = 0;

      for (let index = 0; index < points.length; index += 1) {
        if (points[index].docY <= window.scrollY + referenceY) {
          next = index;
        }
      }

      if (!force && next === activeIndex) return;

      activeIndex = next;
      const point = points[activeIndex];
      cursor.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`;
    };

    const measure = () => {
      const listRect = list.getBoundingClientRect();

      points = markers.map((marker) => {
        const rect = marker.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2 - listRect.left - list.clientLeft,
          y: rect.top + rect.height / 2 - listRect.top - list.clientTop,
          docY: rect.top + window.scrollY + rect.height / 2,
        };
      });

      update(true);
    };

    const handleScroll = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        update();
      });
    };

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => measure());

    measure();
    readyFrame = requestAnimationFrame(() => {
      cursor.dataset.ready = "true";
    });

    resizeObserver?.observe(list);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", handleScroll, { passive: true });

    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(readyFrame);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <span
      ref={cursorRef}
      aria-hidden="true"
      className="timeline-cursor"
    />
  );
}
