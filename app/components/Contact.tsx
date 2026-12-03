// Ganti dengan alamat aslimu.
const email = "kmdesta13@gmail.com";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/DestaOne",
    icon: <path d="M9 19c-4.5 1.4-4.5-2.3-6-2.8M15 21.5v-3.6a3.1 3.1 0 0 0-.9-2.4c3-.3 6.1-1.5 6.1-6.600a5.100 5.100 0 0 0-1.400-3.600 4.800 4.800 0 0 0-.100-3.500s-1.200-.300-3.700 1.400a12.900 12.900 0 0 0-6.600 0C5.900 1.500 4.700 1.800 4.700 1.800a4.800 4.800 0 0 0-.100 3.500 5.100 5.100 0 0 0-1.400 3.600c0 5 3.1 6.2 6.1 6.600a3.1 3.1 0 0 0-.900 2.400v3.600" />,
  },
  {
    label: "LinkedIn",
    href: "www.linkedin.com/in/kmdesta",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: "Email",
    href: `mailto:${email}`,
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="1" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ik_desta",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="flex min-h-screen flex-col pt-28 md:pr-6 md:pt-24">
      <div className="flex max-w-6xl flex-1 flex-col justify-center py-10">
        <p className="font-mono text-sm tracking-widest text-accent-2">{"// 05 CONTACT"}</p>
        <h2 className="mt-4 max-w-4xl font-display text-3xl font-black uppercase leading-[1.15] md:text-5xl lg:text-6xl">
          <span className="neon-text block text-balance">Have something in mind?</span>
          <span className="block text-accent">Let&apos;s build it.</span>
        </h2>
        <a
          href={`mailto:${email}`}
          className="cut mt-10 self-start bg-accent px-8 py-4 font-mono uppercase tracking-widest text-on-accent transition hover:brightness-125 active:scale-95"
        >
          Contact me
        </a>
      </div>

      <footer className="flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-accent-2/40 py-6">
        <p className="font-mono text-sm tracking-widest opacity-60">© 2026 Desta. All rights reserved.</p>
        <ul className="flex gap-3">
          {links.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="grid size-11 place-items-center border border-accent-2/50 text-accent-2 transition hover:bg-accent-2/15 hover:shadow-[0_0_20px_-4px] hover:shadow-accent-2"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
