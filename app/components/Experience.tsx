import CityDrive from "./CityDrive";

// Placeholder: ganti period, title, place, dan description dengan datamu.
const categories = [
  {
    name: "Experience",
    entries: [
      { period: "September 2026 - Present", title: "Web Developer Intern", place: "PT. Baliyoni Saguna", description: "Responsible for developing company profile website using Laravel, Tailwins CSS and Alpine.js with custom CMS, admin dashboard and Responsive Design" },
      { period: "October 2022 - March 2023", title: "Wordpress Developer", place: "Blue Creative", description: "Making custom websites with WordPress for travel agents and local businesses, complete with custom themes and plugins, and guide for admin." },
    ],
  },
  {
    name: "Education",
    entries: [
      { period: "2024 - Present", title: "Bachelor of Computer Science", place: "INSTIKI", description: "Institut Bisnis dan Teknologi Indonesia, Denpasar. Studying software engineering fundamentals and applying them to practical projects." }
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative flex min-h-screen flex-col justify-center pb-56 pt-32 md:pb-36 md:pr-6 md:pt-24">
      {/* Latar selebar layar, keluar dari padding main. */}
      {/* Di ponsel pemandangan hanya di bagian bawah agar ukurannya pas. */}
      <CityDrive className="absolute bottom-0 left-[calc(var(--gutter)*-1)] right-[calc(var(--right)*-1)] h-56 md:top-0 md:h-auto" />

      <div className="relative w-full max-w-6xl">
        <p className="font-mono text-sm tracking-widest text-accent-2">{"// 04"}</p>
        <h2 className="neon-text mt-2 font-display text-3xl font-black uppercase tracking-wider md:text-5xl">Experience</h2>

        {/* Tiap kategori punya panel gelap agar teks terpisah dari latar yang bergerak. */}
        <div className="mt-4 grid gap-3 md:mt-6 md:gap-5 lg:grid-cols-2">
          {categories.map(({ name, entries }) => (
            <div key={name} className="cut border-t-2 border-accent bg-background/75 p-4 md:p-5">
              <div className="flex items-center gap-4">
                <h3 className="font-mono text-sm uppercase tracking-[0.35em] text-accent-2">{name}</h3>
                <span aria-hidden="true" className="h-px flex-1 bg-accent-2/40" />
                <span aria-hidden="true" className="-ml-4 size-2.5 bg-accent shadow-[0_0_12px] shadow-accent" />
              </div>

              {/* Garis waktu dengan penanda di tiap entri. */}
              <ol className="mt-5 space-y-4 border-l border-accent-2/40">
                {entries.map((entry) => (
                  <li key={entry.title} className="relative pl-6">
                    <span aria-hidden="true" className="absolute -left-1.5 top-1 size-[11px] rotate-45 bg-accent shadow-[0_0_10px] shadow-accent" />
                    <p className="font-mono text-sm tracking-widest text-accent">{entry.period}</p>
                    <h4 className="mt-1 font-display text-base font-bold uppercase tracking-wide md:mt-2 md:text-lg">{entry.title}</h4>
                    <p className="mt-1 text-accent-2">{entry.place}</p>
                    <p className="mt-1 text-sm leading-relaxed opacity-70 md:mt-2 md:text-base">{entry.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
