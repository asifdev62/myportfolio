"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, summary, label, [data-cursor-hover]";

/** Time constant (ms) for how quickly the ring catches up to the pointer. */
const RING_FOLLOW_MS = 90;

/**
 * Custom pointer accent: the native cursor stays visible, a small accent dot
 * sits exactly on the pointer position with zero lag, and a larger ring
 * trails behind it with smooth easing.
 *
 * Only activates on fine-pointer devices without reduced-motion preference;
 * touch and reduced-motion visitors keep the native cursor. Position updates
 * are written straight to the DOM, so moving the mouse never re-renders React.
 */
export default function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!root || !ring || !dot) return;

    const docEl = document.documentElement;

    let targetX = -100;
    let targetY = -100;
    let ringX = targetX;
    let ringY = targetY;
    let lastTime = performance.now();
    let hasPosition = false;
    let frame = 0;

    const render = (now: number) => {
      // Time-based easing keeps the trail consistent across frame rates.
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;
      const ease = 1 - Math.exp(-dt / RING_FOLLOW_MS);

      ringX += (targetX - ringX) * ease;
      ringY += (targetY - ringY) * ease;

      ring.style.translate = `${ringX}px ${ringY}px`;

      frame = requestAnimationFrame(render);
    };

    const hide = () => {
      delete root.dataset.visible;
      delete root.dataset.hover;
      delete root.dataset.pressed;
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      targetX = event.clientX;
      targetY = event.clientY;

      // Dot is locked to the real pointer position with zero lag.
      dot.style.translate = `${targetX}px ${targetY}px`;

      if (!hasPosition) {
        hasPosition = true;
        ringX = targetX;
        ringY = targetY;
        ring.style.translate = `${ringX}px ${ringY}px`;
      }

      root.dataset.visible = "true";

      const target = event.target;
      const hovering =
        target instanceof Element &&
        target.closest(INTERACTIVE_SELECTOR) !== null;

      if (hovering) {
        root.dataset.hover = "true";
      } else {
        delete root.dataset.hover;
      }
    };

    const handleDown = () => {
      root.dataset.pressed = "true";
    };

    const handleUp = () => {
      delete root.dataset.pressed;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    window.addEventListener("pointercancel", handleUp, { passive: true });
    window.addEventListener("blur", hide);
    docEl.addEventListener("pointerleave", hide);
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
      window.removeEventListener("blur", hide);
      docEl.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
