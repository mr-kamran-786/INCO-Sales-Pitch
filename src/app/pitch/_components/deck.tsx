"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Expand, Keyboard } from "lucide-react";
import { Brief } from "./brief";
import { Closing, Plan, Trust } from "./closing";
import { Coach } from "./coach";
import { Hero } from "./hero";
import { Intake } from "./intake";
import { Loop } from "./loop";
import { Measure } from "./measure";
import { LangProvider, type Lang } from "./primitives";
import { Reactivation } from "./reactivation";
import { Score } from "./score";
import { Shift } from "./shift";
import { Territory } from "./territory";

const CHAPTERS: { id: string; sv: string; en: string; dark?: boolean }[] = [
  { id: "start", sv: "Start", en: "Start" },
  { id: "skiftet", sv: "Skiftet", en: "The shift" },
  { id: "intag", sv: "Intag", en: "Intake", dark: true },
  { id: "reaktivering", sv: "Reaktivering", en: "Reactivation" },
  { id: "prioritet", sv: "Prioritet", en: "Priority" },
  { id: "samtal", sv: "Samtal", en: "Call", dark: true },
  { id: "radgivare", sv: "Rådgivare", en: "Advisor" },
  { id: "kretslopp", sv: "Kretslopp", en: "Loop", dark: true },
  { id: "matning", sv: "Mätning", en: "Measure" },
  { id: "karta", sv: "Karta", en: "Map" },
  { id: "fortroende", sv: "Förtroende", en: "Trust", dark: true },
  { id: "pilot", sv: "Pilot", en: "Pilot" },
  { id: "slut", sv: "Slut", en: "End", dark: true },
];

export function PitchDeck() {
  // Swedish by default (prerendered); switch with the SV/EN toggle or the L key.
  const [lang, setLang] = useState<Lang>("sv");
  const [current, setCurrent] = useState("start");
  const [help, setHelp] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Track the chapter currently in view.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setCurrent(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = useCallback((dir: 1 | -1) => {
    const idx = CHAPTERS.findIndex((c) => c.id === current);
    const next = CHAPTERS[Math.min(CHAPTERS.length - 1, Math.max(0, idx + dir))];
    document.getElementById(next.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [current]);

  const fullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
    else document.documentElement.requestFullscreen().catch(() => undefined);
  }, []);

  // Presenter keys: → / PageDown next chapter, ← / PageUp previous, F fullscreen, L language, ? help.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowRight", "PageDown"].includes(e.key)) {
        e.preventDefault();
        go(1);
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(-1);
      } else if (e.key.toLowerCase() === "f") fullscreen();
      else if (e.key.toLowerCase() === "l") setLang(lang === "sv" ? "en" : "sv");
      else if (e.key === "?") setHelp((h) => !h);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, fullscreen, setLang, lang]);

  const dark = CHAPTERS.find((c) => c.id === current)?.dark;
  const fg = dark ? "var(--night-text)" : "var(--ink)";

  return (
    <LangProvider value={lang}>
      <motion.div className="fixed top-0 left-0 z-50 h-[2px] w-full origin-left" style={{ scaleX: progress, background: "var(--signal)" }} />
      <header
        className="fixed inset-x-0 top-0 z-40 transition-colors duration-500"
        style={{ color: fg, background: dark ? "rgb(14 16 19 / 0.82)" : "rgb(243 239 230 / 0.82)", backdropFilter: "blur(10px)" }}
      >
        <div className="mx-auto flex h-14 w-full max-w-[1320px] items-center gap-6 px-5 md:px-10">
          <a href="#start" className="flex items-baseline gap-2 whitespace-nowrap" aria-label="INCO Sales Intelligence">
            <span className="text-[15px] font-semibold tracking-[0.18em]">INCO</span>
            <span className="eyebrow opacity-60">Sales Intelligence</span>
          </a>
          <nav className="mx-auto hidden items-center gap-4 2xl:flex" aria-label={lang === "sv" ? "Kapitel" : "Chapters"}>
            {CHAPTERS.slice(1, -1).map((c, i) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="eyebrow transition-opacity"
                style={{ opacity: current === c.id ? 1 : 0.45 }}
                aria-current={current === c.id ? "true" : undefined}
              >
                <span className="mono mr-1" style={{ color: current === c.id ? "var(--signal)" : undefined }}>{String(i + 1).padStart(2, "0")}</span>
                {lang === "sv" ? c.sv : c.en}
              </a>
            ))}
          </nav>
          {(() => {
            const idx = CHAPTERS.findIndex((c) => c.id === current);
            const c = CHAPTERS[idx];
            return idx > 0 && idx < CHAPTERS.length - 1 ? (
              <div className="eyebrow mx-auto hidden items-center gap-2 md:flex 2xl:hidden" aria-live="polite">
                <span className="mono" style={{ color: "var(--signal)" }}>{String(idx).padStart(2, "0")}</span>
                <span>{lang === "sv" ? c.sv : c.en}</span>
                <span className="opacity-40">/ {String(CHAPTERS.length - 2).padStart(2, "0")}</span>
              </div>
            ) : null;
          })()}
          <div className="ml-auto flex items-center gap-1 2xl:ml-0">
            <div className="flex rounded-full border p-0.5" role="group" aria-label="Language" style={{ borderColor: dark ? "var(--night-rule)" : "var(--rule)" }}>
              {(["sv", "en"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className="eyebrow rounded-full px-2.5 py-1"
                  style={lang === l ? { background: fg, color: dark ? "var(--night)" : "var(--paper)" } : undefined}
                >
                  {l}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setHelp((h) => !h)} className="hidden size-8 place-items-center rounded-full opacity-70 hover:opacity-100 md:grid" aria-label="Keyboard shortcuts">
              <Keyboard className="size-4" />
            </button>
            <button type="button" onClick={fullscreen} className="hidden size-8 place-items-center rounded-full opacity-70 hover:opacity-100 md:grid" aria-label="Fullscreen">
              <Expand className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {help && (
        <div className="fixed right-5 bottom-5 z-50 w-72 border p-5 text-sm shadow-xl" style={{ background: "var(--paper)", borderColor: "var(--ink)" }} role="dialog" aria-label="Shortcuts">
          <div className="eyebrow mb-3" style={{ color: "var(--muted)" }}>{lang === "sv" ? "Presentationsläge" : "Presenter mode"}</div>
          {[
            ["→  /  PgDn", lang === "sv" ? "Nästa kapitel" : "Next chapter"],
            ["←  /  PgUp", lang === "sv" ? "Föregående kapitel" : "Previous chapter"],
            ["F", lang === "sv" ? "Helskärm" : "Fullscreen"],
            ["L", lang === "sv" ? "Byt språk" : "Switch language"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b py-1.5 last:border-0">
              <span className="mono">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
      )}

      {/* Side chapter index */}
      <div className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col gap-2 lg:flex" aria-hidden>
        {CHAPTERS.map((c) => (
          <a key={c.id} href={`#${c.id}`} tabIndex={-1} className="block h-[2px] transition-all duration-500" style={{ width: current === c.id ? 22 : 10, background: current === c.id ? "var(--signal)" : dark ? "var(--night-muted)" : "var(--muted)", opacity: current === c.id ? 1 : 0.5 }} />
        ))}
      </div>

      <main lang={lang}>
        <Hero />
        <Shift />
        <Intake />
        <Reactivation />
        <Score />
        <Coach />
        <Brief />
        <Loop />
        <Measure />
        <Territory />
        <Trust />
        <Plan />
        <Closing />
      </main>
    </LangProvider>
  );
}
