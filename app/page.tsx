import About from "./components/About";
import BootScreen from "./components/BootScreen";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import WheelNav from "./components/WheelNav";
import Work from "./components/Work";

export default function Home() {
  return (
    <>
      <a href="#home" data-text="DESTA" className="glitch neon-text fixed! left-1/2 top-4 z-20 -translate-x-1/2 font-display text-base font-black tracking-widest md:left-(--gutter) md:top-8 md:translate-x-0 md:text-2xl">
        DESTA
      </a>
      <BootScreen />
      {/* Di ponsel: konten yang di-scroll memudar sebelum sampai di belakang wheel. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[9] h-32 bg-gradient-to-b from-background from-80% to-transparent md:hidden" />
      <WheelNav />
      <main className="pl-(--gutter) pr-(--right)">
        <Hero />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
