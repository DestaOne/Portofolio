"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Foto placeholder dari Unsplash.
const photo = (id: string) => `https://images.unsplash.com/photo-${id}?w=1900&h=907&fit=crop`;

// Ganti isi Project Two dan Three dengan project aslimu.
// Gambar project sendiri ditaruh di folder public.
const projects = [
  {
    name: "Elka Mandiri",
    image: "/project-elka-mandiri.png",
    alt: "Home page of the Elka Mandiri company profile website",
    tools: ["Laravel", "Tailwind CSS", "Alpine.js"],
    description:
      "A company profile website for Elka Mandiri, a supplier of office machines, computers, software, and furniture.",
  },
  {
    name: "Project Two",
    alt: "Placeholder image for Project Two",
    image: photo("1461749280684-dccba630e2f6"),
    tools: ["Language", "Tool"],
    description: "A short description of your second project goes here.",
  },
  {
    name: "Project Three",
    alt: "Placeholder image for Project Three",
    image: photo("1518770660439-4636190af475"),
    tools: ["Language", "Tool"],
    description: "A short description of your third project goes here.",
  },
];

export default function Work() {
  const ref = useRef<HTMLElement>(null);
  // 0 = card pertama di depan, 1 = card kedua, dan seterusnya (termasuk pecahan).
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function update() {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const scrolled = -box.top / (box.height - window.innerHeight);
      setProgress(Math.max(0, Math.min(1, scrolled)) * (projects.length - 1));
    }
    // Paling banyak satu pembaruan per frame.
    let frame = 0;
    const schedule = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    // Section tinggi memberi jarak scroll, isinya menempel di layar.
    <section ref={ref} id="work" className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-28 md:pr-6 md:pt-16">
        <div className="flex items-baseline gap-4">
          <h2 className="neon-text font-display text-3xl font-black uppercase tracking-wider md:text-4xl">Work</h2>
          <p className="font-mono text-sm tracking-widest text-accent-2">{"// 02"}</p>
        </div>

        {/* Semua card menempati sel grid yang sama sehingga bertumpuk. */}
        <ul className="mt-3 grid max-w-7xl pb-8 md:mt-5">
          {projects.map(({ name, image, alt, tools, description }, i) => {
            const leave = Math.max(0, Math.min(1, progress - i)); // card depan terangkat
            const depth = Math.max(0, i - progress); // posisi di belakang
            return (
              <li
                key={name}
                inert={Math.round(progress) !== i}
                className="cut col-start-1 row-start-1 grid bg-accent-2 p-px will-change-transform"
                style={{
                  zIndex: projects.length - i,
                  opacity: 1 - leave, // memudar agar tidak menabrak nama di atas
                  transform: `translateY(calc(${depth * 24}px - ${leave * 100}vh)) scale(${1 - depth * 0.05}) rotate(${leave * -4}deg)`,
                }}
              >
                {/* li menjadi garis neon, div ini isinya: judul, gambar, tools, deskripsi. */}
                <div className="cut flex flex-col border-t-4 border-accent bg-surface p-3 md:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-base font-bold uppercase tracking-wide md:text-2xl">{name}</h3>
                    <span className="font-mono text-xs tracking-widest text-accent md:text-sm">
                      PROJECT_0{i + 1} / 0{projects.length}
                    </span>
                  </div>
                  {/* Tinggi gambar dibatasi agar card muat di layar. Gambar tetap utuh (object-contain). */}
                  <div className="relative mt-3 aspect-[1900/907] max-h-[max(10rem,calc(100vh_-_24.5rem))] w-full bg-black/30">
                    <Image src={image} alt={alt} fill sizes="(min-width: 768px) 1200px, 70vw" className="object-contain" />
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-1.5 md:gap-2">
                    {tools.map((tool) => (
                      <li key={tool} className="border border-accent-2/50 bg-accent-2/10 px-2 py-0.5 font-mono text-xs text-accent-2 md:px-3 md:py-1 md:text-sm">
                        {tool}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-sm leading-relaxed opacity-70 md:text-base">{description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
