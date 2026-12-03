const stack = [
  { group: "Front End", items: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Alpine.js", "Next.js"] },
  { group: "Back End", items: ["PHP", "Laravel", "MySQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Figma", "Vercel", "VS Code"] },
];

export default function TechStack() {
  return (
    <div className="mt-20">
      {/* Judul dengan garis dan kotak, sama seperti About. */}
      <div className="flex items-center gap-6">
        <h2 className="font-mono text-sm uppercase tracking-[0.35em] text-accent-2">Tech Stack</h2>
        <span aria-hidden="true" className="h-px flex-1 bg-accent-2/40" />
        <span aria-hidden="true" className="-ml-6 size-2.5 bg-accent shadow-[0_0_12px] shadow-accent" />
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {stack.map(({ group, items }) => (
          <div key={group} className="cut bg-accent-2 p-px">
            <div className="cut h-full border-t-4 border-accent bg-surface p-5">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide">{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="border border-accent-2/50 bg-accent-2/10 px-3 py-1 font-mono text-sm text-accent-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
