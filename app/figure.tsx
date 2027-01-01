"use client";
import { useEffect, useRef, useState } from "react";
import { mountMonogram } from "./monogram";
import { RotateCcw, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const names = ["Trefoil", "Infinity", "Orbit"];
const { cos, sin, PI } = Math;
function draw(
  ctx: CanvasRenderingContext2D,
  id: number,
  time: number,
  tilt: number,
) {
  const size = ctx.canvas.width;
  ctx.setTransform(size / 800, 0, 0, size / 800, size / 2, size / 2);
  ctx.clearRect(-400, -400, 800, 800);
  const angle = -0.38 + 0.19 * sin(time * 0.68) + tilt;
  const pitch = 0.32 * sin(time);
  const rings: { x: number; y: number; z: number }[] = [];
  for (let i = 0; i < 360; i++) {
    const t = (i * 2 * PI) / 360;
    const [x, y, z] =
      id === 0
        ? [
            90 * (sin(t) + 2 * sin(2 * t)),
            90 * (cos(t) - 2 * cos(2 * t)) + 30,
            -110 * sin(3 * t),
          ]
        : id === 1
          ? [268 * cos(t), 145 * sin(2 * t), 110 * sin(t)]
          : [225 * cos(t), 225 * sin(t), 130 * sin(4 * t)];
    const v = y * cos(pitch) - z * sin(pitch);
    rings.push({
      x: x * cos(angle) - v * sin(angle),
      y: x * sin(angle) + v * cos(angle),
      z: y * sin(pitch) + z * cos(pitch),
    });
  }
  // The tangent determines the apparent width of each circular cross-section.
  const sections = rings.map((r, i) => {
    const a = rings[(i + 359) % 360],
      b = rings[(i + 1) % 360];
    const dx = b.x - a.x,
      dy = b.y - a.y,
      dz = b.z - a.z;
    return {
      ...r,
      rotation: Math.atan2(dy, dx),
      width: Math.abs(dz) / Math.hypot(dx, dy, dz),
    };
  });
  sections.sort((a, b) => a.z - b.z);
  const radius = id === 2 ? 94 : 72;
  const gradient = ctx.createRadialGradient(-30, -52, 1, 0, 0, radius);
  ["#d3e5ff", "#9bbfff", "#668fed", "#4465c3", "#302679", "#181334"].forEach(
    (c, i) => gradient.addColorStop([0, 0.35, 0.62, 0.83, 0.96, 1][i], c),
  );
  ctx.fillStyle = gradient;
  for (const { x, y, z, width, rotation } of sections) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * width + 5, radius, rotation, 0, 2 * PI);
    ctx.fill();
    ctx.fillStyle = "rgba(21,14,60," + Math.max(0, (30 - z) / 350) + ")";
    ctx.fill();
    ctx.strokeStyle = "#171437b0";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }
}
export default function Figure() {
  const [id, setId] = useState(-1);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (id === -1) return mountMonogram(ref.current);
  }, [id]);
  const prev = (
    <button
      aria-label="Previous sculpture"
      onClick={() => setId(id === -1 ? 2 : id - 1)}
    >
      <ArrowLeft />
    </button>
  );
  const next = (
    <button
      aria-label="Next sculpture"
      onClick={() => setId(id === 2 ? -1 : id + 1)}
    >
      <ArrowRight />
    </button>
  );
  if (id !== -1) return <Sculpture id={id} prev={prev} next={next} />;
  return (
    <figure className="monogram" ref={ref}>
      <div
        role="img"
        aria-label="Infinity ribbon forming the SB monogram"
        className="stage"
      />
      <figcaption>
        <small>SB monogram</small>
        {prev}
        <button className="replay" aria-label="Replay animation">
          <RotateCcw />
        </button>
        <button className="pause" aria-label="Pause animation">
          <Pause />
          <Play />
        </button>
        {next}
      </figcaption>
    </figure>
  );
}
function Sculpture({
  id,
  prev,
  next,
}: {
  id: number;
  prev: React.ReactNode;
  next: React.ReactNode;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  const [playing, setPlaying] = useState(false);
  const time = useRef(0);
  const tilt = useRef(0);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.style.background = "none";
    let frame = 0,
      last = 0,
      target = 0;
    function tick(now: number) {
      if (now - last >= 33) {
        time.current += Math.min(50, now - last) / 1400;
        last = now;
        tilt.current += (target - tilt.current) * 0.08;
        draw(ctx!, id, time.current, tilt.current);
      }
      frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      target = (e.offsetX / canvas.clientWidth - 0.5) * 0.8;
    }
    function reset() {
      target = 0;
    }
    draw(ctx!, id, time.current, tilt.current);
    if (!playing) return;
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, [playing, id]);
  return (
    <figure className="sculpture">
      <div className="stage">
        <canvas
          key={id}
          ref={ref}
          width="960"
          height="960"
          aria-label={names[id] + " sculpture"}
        />
      </div>
      <figcaption>
        <small aria-live="polite">{names[id]}</small>
        {prev}
        <button
          aria-label={playing ? "Pause animation" : "Play animation"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        {next}
      </figcaption>
    </figure>
  );
}
