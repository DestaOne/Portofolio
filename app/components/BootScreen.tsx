"use client";

import { useEffect, useState } from "react";

// Urutan login. Satu "tick" = 40ms.
const TICK = 40;
const USER = "guest";
const PASSWORD = "********";
const USER_AT = 8; // mulai mengetik nama user
const PASSWORD_AT = 22; // mulai mengetik password
const LOAD_AT = 42; // bar loading mulai
const GRANTED_AT = 72; // akses diterima
const LEAVE_AT = 90; // layar mulai menutup
const DONE_AT = 104; // layar dilepas

export default function BootScreen() {
  const [tick, setTick] = useState(0);
  const done = tick >= DONE_AT;

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    root.style.overflow = "hidden"; // halaman tidak bisa di-scroll selama loading
    const timer = setInterval(() => setTick((t) => t + 1), TICK);
    // Klik atau tombol apa saja melewati animasi.
    const skip = () => setTick((t) => Math.max(t, LEAVE_AT));
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      root.style.overflow = "";
      clearInterval(timer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [done]);

  if (done) return null;

  const typed = (text: string, from: number) => text.slice(0, Math.max(0, Math.floor((tick - from) / 2)));
  const percent = Math.round(Math.max(0, Math.min(1, (tick - LOAD_AT) / (GRANTED_AT - LOAD_AT))) * 100);
  const granted = tick >= GRANTED_AT;
  const cursor = <span className="ml-0.5 animate-pulse text-accent">_</span>;

  return (
    <div
      className={`boot fixed inset-0 z-40 grid place-items-center bg-background px-6 ${tick >= LEAVE_AT ? "boot-leave" : ""}`}
    >
      <noscript>
        <style>{".boot{display:none}"}</style>
      </noscript>
      <p className="sr-only" role="status">
        Loading portfolio
      </p>

      <div aria-hidden="true" className="cut w-full max-w-md bg-accent-2 p-px font-mono">
        <div className="cut bg-surface">
          <div className="flex justify-between bg-accent px-5 py-2 text-xs tracking-widest text-on-accent">
            <span>DESTA_OS</span>
            <span>SECURE LOGIN</span>
          </div>
          <div className="space-y-3 p-5 text-sm tracking-widest md:p-7">
            <p className="text-accent-2">{"> CONNECTING TO SYSTEM..."}</p>
            <p className="border border-accent-2/40 px-3 py-2">
              USER: {typed(USER, USER_AT)}
              {tick < PASSWORD_AT && cursor}
            </p>
            <p className="border border-accent-2/40 px-3 py-2">
              PASS: {typed(PASSWORD, PASSWORD_AT)}
              {tick >= PASSWORD_AT && tick < LOAD_AT && cursor}
            </p>
            <div className="h-2 bg-accent-2/15">
              <div className="h-full bg-accent-2 shadow-[0_0_12px] shadow-accent-2" style={{ width: `${percent}%` }} />
            </div>
            <p className="flex justify-between text-xs opacity-70">
              <span>{granted ? "AUTHENTICATED" : "AUTHENTICATING"}</span>
              <span>{percent}%</span>
            </p>
            <p
              data-text="ACCESS GRANTED"
              className={`glitch neon-text text-center font-display text-xl font-black text-accent-2 md:text-2xl ${granted ? "" : "invisible"}`}
            >
              ACCESS GRANTED
            </p>
          </div>
        </div>
      </div>

      <p aria-hidden="true" className="absolute bottom-8 font-mono text-xs tracking-widest opacity-50">
        CLICK OR PRESS ANY KEY TO SKIP
      </p>
    </div>
  );
}
