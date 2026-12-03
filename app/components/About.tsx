import Image from "next/image";
import TechStack from "./TechStack";

// Foto placeholder dari Unsplash. Ganti dengan fotomu, misalnya "/foto.jpg" di folder public.
const photo = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=1000&fit=crop";

// Ganti dengan data aslimu.
const fullName = "Desta";
const identity = "Beginner designer & developer, based in Your City";

// Empat siku di luar sudut gambar.
const corners = [
  "-left-2.5 -top-2.5 border-l-2 border-t-2",
  "-right-2.5 -top-2.5 border-r-2 border-t-2",
  "-bottom-2.5 -left-2.5 border-b-2 border-l-2",
  "-bottom-2.5 -right-2.5 border-b-2 border-r-2",
];

export default function About() {
  return (
    <section id="about" className="flex min-h-screen flex-col justify-center py-24 max-md:pt-32 md:pr-6">
      <div className="w-full max-w-6xl">
        {/* Judul section dengan garis dan kotak di ujungnya. */}
        <div className="flex items-center gap-6">
          <h2 className="font-mono text-sm uppercase tracking-[0.35em] text-accent-2">About</h2>
          <span aria-hidden="true" className="h-px flex-1 bg-accent-2/40" />
          <span aria-hidden="true" className="-ml-6 size-2.5 bg-accent shadow-[0_0_12px] shadow-accent" />
        </div>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
          {/* Gambar dan identitas di bawahnya. */}
          <figure className="w-full max-w-64 shrink-0 self-center px-2.5 md:max-w-80 md:self-start">
            <div className="relative">
              <div className="relative aspect-[4/5] bg-surface">
                <Image src={photo} alt="Placeholder photo of a circuit board" fill sizes="320px" className="object-cover grayscale" />
              </div>
              {corners.map((corner) => (
                <span key={corner} aria-hidden="true" className={`absolute size-5 border-accent-2 ${corner}`} />
              ))}
            </div>
            <figcaption className="mt-6">
              <p className="font-display text-lg font-bold">{fullName}</p>
              <p className="mt-1 text-sm opacity-70">{identity}</p>
            </figcaption>
          </figure>

          {/* Judul dan deskripsi. */}
          <div>
            <h3 className="font-display text-2xl font-black leading-tight md:text-5xl">
              <span className="neon-text">Curious by nature,</span>{" "}
              <span className="block text-foreground/50">learning by building.</span>
            </h3>
            <p className="mt-6 text-lg font-semibold leading-relaxed md:text-xl">
              I&apos;m Desta, a beginner designer and developer who enjoys turning ideas into things for the web.
            </p>
            <p className="mt-5 leading-relaxed opacity-70">
              I like websites that are clear and easy to use. When I start a project, I think about who will use it,
              then shape the layout and features around that.
            </p>
            <p className="mt-4 leading-relaxed opacity-70">
              I&apos;m currently learning Next.js, TypeScript, and Tailwind CSS. I learn best by building real projects
              and improving them step by step.
            </p>
          </div>
        </div>

        <TechStack />
      </div>
    </section>
  );
}
