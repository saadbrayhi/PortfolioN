"use client";

import { useEffect, useRef } from "react";

export default function Figure() {
  const figure = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const art = figure.current!;
    const stage = button.current!;
    if (!HTMLCanvasElement.prototype.transferControlToOffscreen) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
    const width = () =>
      Math.min(
        compact ? 560 : 800,
        Math.round(stage.clientWidth * Math.min(devicePixelRatio, 1.5)),
      );
    let worker: Worker | undefined;
    let canvas: HTMLCanvasElement | undefined;
    let visible = false;
    let failed = false;
    let lastSize = 0;
    let scrollFrame = 0;

    function stop() {
      worker?.terminate();
      worker = undefined;
      canvas?.remove();
      canvas = undefined;
      art.classList.remove("ready");
      stage.disabled = true;
    }

    function updateScroll() {
      const box = stage.getBoundingClientRect();
      const amount = Math.max(
        0,
        Math.min(1, (70 - box.top) / (box.width * 0.32)),
      );
      worker?.postMessage({ type: "scroll", amount });
    }

    function syncVisibility() {
      const playing = visible && !document.hidden && !motion.matches;
      if (playing && !worker && !failed) {
        try {
          canvas = document.createElement("canvas");
          canvas.setAttribute("aria-hidden", "true");
          stage.prepend(canvas);
          const offscreen = canvas.transferControlToOffscreen();
          worker = new Worker(new URL("./monogram.worker.js", import.meta.url));
          const accent = getComputedStyle(art)
            .getPropertyValue("--accent")
            .trim();
          worker.onmessage = ({ data }) => {
            if (data.type === "ready") {
              art.classList.add("ready");
              stage.disabled = false;
              worker?.postMessage({ type: "play" });
            } else if (data.type === "unavailable") {
              failed = true;
              stop();
            }
          };
          worker.onerror = () => {
            failed = true;
            stop();
          };
          lastSize = width();
          worker.postMessage(
            {
              type: "init",
              canvas: offscreen,
              compact,
              size: lastSize,
              accent: [1, 3, 5].map(
                (i) => parseInt(accent.slice(i, i + 2), 16) / 255,
              ),
            },
            [offscreen],
          );
          updateScroll();
        } catch {
          failed = true;
          stop();
        }
      }
      worker?.postMessage({ type: "visibility", visible: playing });
    }

    function onMotionChange() {
      if (motion.matches) stop();
      else syncVisibility();
    }

    function onScroll() {
      if (!worker || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        updateScroll();
      });
    }

    function pointer(event: PointerEvent) {
      if (!worker || event.pointerType === "touch") return;
      const box = stage.getBoundingClientRect();
      worker.postMessage({
        type: "pointer",
        x: (2 * (event.clientX - box.left)) / box.width - 1,
        y: (2 * (box.top + box.height / 2 - event.clientY)) / box.width,
      });
    }

    const leave = () => worker?.postMessage({ type: "leave" });
    const replay = () => worker?.postMessage({ type: "replay" });
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
        syncVisibility();
      },
      { threshold: [0, 0.15] },
    );
    const resize = new ResizeObserver(() => {
      const size = width();
      if (worker && size > 0 && size !== lastSize) {
        lastSize = size;
        worker.postMessage({ type: "resize", size });
        updateScroll();
      }
    });
    intersection.observe(stage);
    resize.observe(stage);
    stage.addEventListener("click", replay);
    stage.addEventListener("pointermove", pointer);
    stage.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", syncVisibility);
    window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", onMotionChange);
    return () => {
      intersection.disconnect();
      resize.disconnect();
      stage.removeEventListener("click", replay);
      stage.removeEventListener("pointermove", pointer);
      stage.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", onMotionChange);
      cancelAnimationFrame(scrollFrame);
      stop();
    };
  }, []);

  return (
    <figure className="monogram" ref={figure}>
      <button
        ref={button}
        type="button"
        className="stage"
        aria-label="Replay the SB animation"
        disabled
      >
        {/* The image is in the HTML so its download doesn't wait for hydration. */}
        <picture>
          <source media="(max-width: 760px)" srcSet="/assets/sb-small.webp" />
          <img
            src="/assets/sb.webp"
            alt=""
            width="800"
            height="800"
            fetchPriority="high"
          />
        </picture>
      </button>
    </figure>
  );
}
