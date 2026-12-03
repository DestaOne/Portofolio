"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { sections } from "./sections";

// Sudut antar menu (derajat). Di ponsel wheel lebih kecil, jadi jaraknya direnggangkan.
const STEP_WIDE = 38;
const STEP_MOBILE = 65;
const MOBILE = "(max-width: 767px)";

// Posisi tiap huruf saat tulisan dilengkungkan mengikuti wheel (hanya dipakai di ponsel).
const ARC_RADIUS = 95; // jarak tulisan dari pusat wheel (px)
const LETTER = 8.4; // perkiraan lebar satu huruf (px)

function ArcText({ text }: { text: string }) {
  return [...text].map((letter, i) => {
    const angle = ((i - (text.length - 1) / 2) * LETTER) / ARC_RADIUS;
    const style = {
      "--lift": `${(-ARC_RADIUS * (1 - Math.cos(angle))).toFixed(2)}px`,
      "--tilt": `${(-angle).toFixed(4)}rad`,
    } as React.CSSProperties;
    return (
      <span key={i} aria-hidden="true" className="arc-letter" style={style}>
        {letter}
      </span>
    );
  });
}

function watchMobile(onChange: () => void) {
  const query = window.matchMedia(MOBILE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type Drag = { y: number; x: number; angle: number; from: number; rotation: number; moved: boolean };

// Sudut kursor terhadap pusat wheel: tepi kanan tengah layar, atau tepi atas tengah di ponsel.
function pointerAngle(x: number, y: number) {
  const width = document.documentElement.clientWidth;
  const wide = window.matchMedia("(min-width: 768px)").matches;
  const center = wide ? { x: width, y: window.innerHeight / 2 } : { x: width / 2, y: 0 };
  return (Math.atan2(y - center.y, x - center.x) * 180) / Math.PI;
}

const circle = (inset: string) => ({
  left: `calc(var(--wheel) * -${inset})`,
  top: `calc(var(--wheel) * -${inset})`,
  width: `calc(var(--wheel) * ${inset} * 2)`,
  height: `calc(var(--wheel) * ${inset} * 2)`,
});

export default function WheelNav() {
  const [active, setActive] = useState(0);
  const mobile = useSyncExternalStore(watchMobile, () => window.matchMedia(MOBILE).matches, () => false);
  const step = mobile ? STEP_MOBILE : STEP_WIDE;
  // Sudut wheel selama diputar dengan kursor; null berarti ikut section aktif.
  const [dragRotation, setDragRotation] = useState<number | null>(null);
  const drag = useRef<Drag | null>(null);
  const target = useRef<number | null>(null);
  const dragged = useRef(false);
  const rotation = dragRotation ?? active * step;
  const shown = Math.max(0, Math.min(sections.length - 1, Math.round(rotation / step)));

  // Section aktif adalah yang sedang melewati tengah layar.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = sections.findIndex((s) => s.id === entry.target.id);
          // Setelah wheel dilepas, abaikan section yang hanya dilewati.
          if (target.current !== null && target.current !== index) continue;
          target.current = null;
          setActive(index);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    // Scroll manual membatalkan tujuan tadi.
    const release = () => {
      target.current = null;
    };
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    window.addEventListener("keydown", release);
    return () => {
      observer.disconnect();
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
      window.removeEventListener("keydown", release);
    };
  }, []);

  function start(e: React.PointerEvent) {
    dragged.current = false;
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, angle: pointerAngle(e.clientX, e.clientY), from: rotation, rotation, moved: false };
  }

  function move(e: React.PointerEvent) {
    const d = drag.current;
    if (!d) return;
    if (!d.moved) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const delta = ((pointerAngle(e.clientX, e.clientY) - d.angle + 540) % 360) - 180;
    d.rotation = Math.max(-step / 3, Math.min((sections.length - 1) * step + step / 3, d.from + delta));
    setDragRotation(d.rotation);
  }

  // Saat dilepas, berhenti di menu terdekat lalu menuju section-nya.
  function end() {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    dragged.current = true;
    const index = Math.max(0, Math.min(sections.length - 1, Math.round(d.rotation / step)));
    target.current = index;
    setActive(index);
    setDragRotation(null);
    document.getElementById(sections[index].id)?.scrollIntoView();
  }

  const spin = {
    transform: `rotate(${rotation}deg)`,
    transition: dragRotation === null ? "transform 0.9s cubic-bezier(0.34, 1.4, 0.64, 1)" : "none",
  };

  return (
    // Titik pusat wheel ada di tepi kanan layar. Di ponsel di tepi atas, seluruh wheel diputar 90 derajat.
    <nav
      aria-label="Sections"
      className="fixed left-1/2 top-0 z-10 -rotate-90 select-none md:left-auto md:right-0 md:top-1/2 md:rotate-0"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      // Menahan klik yang muncul setelah wheel diputar.
      onClickCapture={(e) => {
        if (dragged.current) e.preventDefault();
        dragged.current = false;
      }}
    >
      {/* Piringan: area yang bisa dipegang. */}
      <div
        aria-hidden="true"
        className={`absolute touch-none rounded-full border-2 border-accent-2/60 bg-gradient-to-r from-accent/15 via-surface to-surface shadow-[0_0_60px_-12px] shadow-accent-2/60 max-md:bg-surface max-md:bg-none ${dragRotation === null ? "cursor-grab" : "cursor-grabbing"}`}
        style={circle("1")}
      />

      {/* Garis skala, ikut berputar. */}
      <div aria-hidden="true" className="pointer-events-none absolute motion-reduce:!transition-none" style={{ ...circle("0.98"), ...spin }}>
        <div className="size-full rounded-full bg-[repeating-conic-gradient(from_-90.25deg,var(--accent-2)_0_0.5deg,transparent_0.5deg_4deg)] opacity-50 [mask-image:radial-gradient(closest-side,transparent_93%,black_93.5%)]" />
      </div>

      {/* Cincin putus-putus di dalam, berputar berlawanan arah. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full border border-dashed border-accent/60 max-md:hidden motion-reduce:!transition-none"
        style={{ ...circle("0.42"), ...spin, transform: `rotate(${-rotation}deg)` }}
      />

      {/* Inti wheel, hanya hiasan. Di ponsel tempatnya dipakai nama. */}
      <div aria-hidden="true" className="pointer-events-none absolute max-md:hidden rounded-full bg-accent shadow-[0_0_40px_-4px] shadow-accent" style={circle("0.22")} />

      {/* Busur dan titik penanda tetap. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full border-[3px] border-transparent border-l-accent [clip-path:inset(35%_50%_35%_0)]"
        style={circle("1")}
      />
      <span aria-hidden="true" className="pointer-events-none absolute left-[calc(var(--wheel)*-1-5px)] -top-1.5 size-3 rounded-full rotate-45 bg-accent ring-4 ring-accent/25 shadow-[0_0_16px] shadow-accent" />

      <ul className="motion-reduce:!transition-none" style={spin}>
        {sections.map(({ id, label }, i) => {
          const distance = Math.abs(i - shown);
          return (
            <li key={id} className="absolute left-0 top-0" style={{ transform: `rotate(${-i * step}deg)` }}>
              <a
                href={`#${id}`}
                draggable={false}
                aria-label={label}
                aria-current={i === active ? "location" : undefined}
                onClick={() => {
                  target.current = i === active ? null : i;
                  setActive(i);
                }}
                // Lurus hanya saat diam di section itu; selain itu melengkung.
                className={`${i !== shown || dragRotation !== null ? "arc-curved " : ""}absolute left-[calc(var(--wheel)*-1+20px)] top-0 -translate-y-1/2 touch-none max-md:-translate-x-1/2 max-md:rotate-90 whitespace-nowrap font-display uppercase tracking-wider transition-all duration-500 hover:text-accent-2 hover:opacity-100 focus-visible:opacity-100 md:left-[calc(var(--wheel)*-1+24px)] ${
                  i === shown
                    ? "neon-text text-sm font-bold opacity-100 md:text-base"
                    : `text-[10px] md:text-xs ${distance === 1 ? "opacity-50" : "opacity-20 max-md:pointer-events-none max-md:opacity-0"}`
                }`}
              >
                <ArcText text={label} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
