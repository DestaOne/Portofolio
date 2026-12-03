export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center max-md:pb-10 max-md:pt-32 md:pr-6">
      {/* Latar selebar layar, keluar dari padding main. */}
      <div aria-hidden="true" className="offscreen-skip absolute inset-y-0 left-[calc(var(--gutter)*-1)] right-[calc(var(--right)*-1)] overflow-hidden">
        {/* Cahaya neon di langit dan lantai grid. */}
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_100%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent),radial-gradient(50%_40%_at_80%_0%,color-mix(in_srgb,var(--accent-2)_18%,transparent),transparent)]" />
        <div className="grid-floor" />
      </div>

      <div className="relative">
        <p className="font-mono text-sm tracking-widest text-accent-2">{"// SYSTEM ONLINE"}</p>
        <h1
          data-text="A beginner, eager to learn, design, and build."
          className="glitch neon-text mt-4 max-w-4xl font-display text-3xl font-black uppercase leading-[1.15] md:text-5xl lg:text-7xl"
        >
          A beginner, eager to learn, design, and build.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed opacity-70 md:text-xl">
         Hi, I&apos;m Desta, just getting started, and I&apos;m eager to grow by designing and creating my own projects.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#work" className="cut bg-accent px-7 py-3 font-mono uppercase tracking-widest text-on-accent transition hover:brightness-125 active:scale-95">
            View my work
          </a>
          <a href="#contact" className="border border-accent-2 px-7 py-3 font-mono uppercase tracking-widest text-accent-2 transition hover:bg-accent-2/15 hover:shadow-[0_0_24px_-4px] hover:shadow-accent-2 active:scale-95">
            Let&apos;s talk
          </a>
        </div>
      </div>
    </section>
  );
}
