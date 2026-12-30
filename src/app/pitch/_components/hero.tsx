"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { Counter, EASE, Fiction, Reveal, useLang, useT } from "./primitives";

type Row = { id: string; name: string; town: string; history: [string, string]; signal?: [string, string]; score: number };

const START: Row[] = [
  { id: "a", name: "Brattholm Snickeri AB", town: "Göteborg", history: ["Mikrolån 2023", "Microloan 2023"], score: 71 },
  { id: "b", name: "Kvillebäckens Bageri AB", town: "Göteborg", history: ["Hållbarhetsdialog 2024", "Sustainability dialogue 2024"], score: 64 },
  { id: "c", name: "Sävebrons Marinservice AB", town: "Kungälv", history: ["Utvecklingsdialog Växa", "Growth dialogue"], score: 58 },
  { id: "d", name: "Lerumsdalens Elteknik AB", town: "Lerum", history: ["Företagslån 2022", "Business loan 2022"], score: 52 },
  { id: "e", name: "Ekenäs Formgivning AB", town: "Mölndal", history: ["Verifieringsmedel", "Verification funding"], score: 47 },
  { id: "f", name: "Öckerö Fiskrökeri AB", town: "Öckerö", history: ["Mikrolån 2021", "Microloan 2021"], score: 39 },
];

// Scripted "live" events: a verified signal arrives and the queue re-prioritizes.
const EVENTS: { id: string; signal: [string, string]; delta: number }[] = [
  { id: "d", signal: ["Rekryterar 4 elektriker", "Hiring 4 electricians"], delta: +24 },
  { id: "f", signal: ["Ny exportorder, Norge", "New export order, Norway"], delta: +29 },
  { id: "b", signal: ["Bygglov för ny bageriyta", "Permit for new bakery space"], delta: +17 },
  { id: "e", signal: ["Lanserar egen produktserie", "Launching own product line"], delta: +21 },
];

function tier(score: number) {
  if (score >= 65) return { label: "Hög", en: "High", color: "var(--signal)" };
  if (score >= 45) return { label: "Medel", en: "Medium", color: "var(--ink)" };
  return { label: "Låg", en: "Low", color: "var(--muted)" };
}

function LiveQueue() {
  const t = useT();
  const reduce = useReducedMotion();
  const [rows, setRows] = useState(START);
  const [step, setStep] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= EVENTS.length) {
          setRows(START);
          setFlash(null);
          return 0;
        }
        const ev = EVENTS[s];
        setFlash(ev.id);
        setRows((prev) =>
          prev
            .map((r) => (r.id === ev.id ? { ...r, signal: ev.signal, score: Math.min(96, r.score + ev.delta) } : r))
            .sort((a, b) => b.score - a.score),
        );
        return s + 1;
      });
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div className="marks relative rounded-[3px] border bg-[var(--paper)] shadow-[0_40px_80px_-40px_rgb(16_18_22/0.35)]" style={{ borderColor: "var(--ink)" }}>
      <div className="flex items-center justify-between border-b px-5 py-3" style={{ borderColor: "var(--rule)" }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Ringkö · Reaktivering", "Call queue · Reactivation")}</div>
          <div className="mt-0.5 text-sm font-medium">{t("Göteborg med kranskommuner", "Gothenburg region")}</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="pulse size-2 rounded-full" style={{ background: "var(--signal)" }} />
          <span className="eyebrow">{t("Live", "Live")}</span>
        </div>
      </div>
      <LayoutGroup>
        <ol className="divide-y" style={{ borderColor: "var(--rule)" }}>
          {rows.map((r, i) => {
            const tr = tier(r.score);
            const isFlash = flash === r.id;
            return (
              <motion.li
                layout
                key={r.id}
                transition={{ layout: { duration: 0.8, ease: EASE } }}
                className="relative grid grid-cols-[28px_1fr_auto] items-center gap-3 px-5 py-3.5"
                style={{ borderColor: "var(--rule)" }}
              >
                {isFlash && (
                  <motion.span
                    layoutId="flash"
                    className="absolute inset-y-0 left-0 w-[3px]"
                    style={{ background: "var(--signal)" }}
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
                <span className="mono text-xs" style={{ color: "var(--muted)" }}>{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <div className="truncate text-[15px] font-medium">{r.name}</div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs" style={{ color: "var(--muted)" }}>
                    <span>{r.town}</span>
                    <span aria-hidden>·</span>
                    <span>{t(...r.history)}</span>
                    <AnimatePresence>
                      {r.signal && (
                        <motion.span
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="font-medium"
                          style={{ color: "var(--pine)" }}
                        >
                          ↳ {t(...r.signal)}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <div className="text-right">
                  <motion.div key={r.score} initial={{ opacity: 0.2, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="mono text-lg tabular-nums">
                    {r.score}
                  </motion.div>
                  <div className="eyebrow" style={{ color: tr.color }}>{t(tr.label, tr.en)}</div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </LayoutGroup>
      <div className="flex items-center justify-between border-t px-5 py-2.5" style={{ borderColor: "var(--rule)" }}>
        <span className="eyebrow" style={{ color: "var(--muted)" }}>{t("Sorteras om när verifierade signaler kommer in", "Re-ranks as verified signals arrive")}</span>
        <span className="mono text-xs" style={{ color: "var(--muted)" }}>{step}/{EVENTS.length}</span>
      </div>
    </div>
  );
}

export function Hero() {
  const t = useT();
  const lang = useLang();
  const words = [t("Rätt företag.", "The right company."), t("Rätt samtal.", "The right call."), t("Rätt möte.", "The right meeting.")];
  return (
    <section id="start" data-chapter className="grain relative">
      <div className="gridlines pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid w-full max-w-[1320px] grid-cols-12 gap-x-6 gap-y-14 px-5 pt-36 pb-24 md:px-10 md:pt-44 md:pb-32">
        <div className="col-span-12 lg:col-span-7">
          <Reveal>
            <div className="eyebrow flex flex-wrap items-center gap-3" style={{ color: "var(--muted)" }}>
              <span>{t("Förslag till Almi Företagspartner Väst", "Proposal for Almi Företagspartner Väst")}</span>
              <span className="h-px w-8" style={{ background: "var(--rule)" }} />
              <span>INCO Advisory · {t("December 2026", "December 2026")}</span>
            </div>
          </Reveal>
          <h1 className={`display mt-8 ${lang === "sv" ? "text-[clamp(3.4rem,8.4vw,8.6rem)]" : "text-[clamp(3rem,6.4vw,6.6rem)]"}`}>
            {words.map((w, i) => (
              <motion.span
                key={w}
                className={`block ${i === 2 ? "italic" : ""}`}
                style={i === 2 ? { color: "var(--signal)" } : undefined}
                initial={{ opacity: 0, y: "0.35em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.16 }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <Reveal delay={0.7}>
            <p className="mt-10 max-w-xl text-xl leading-relaxed" style={{ color: "var(--ink-2)" }}>
              {t(
                "En säljintelligens som läser Almis egen kundhistorik, hittar vilka tidigare kunder som är redo för nästa steg — och ger varje INCO-agent ett samtal som börjar där relationen slutade.",
                "Sales intelligence that reads Almi's own customer history, finds which former customers are ready for their next step — and gives every INCO agent a call that starts where the relationship left off.",
              )}
            </p>
          </Reveal>
          <Reveal delay={0.85}>
            <a href="#intag" className="link-u mt-10 inline-flex items-center gap-2 text-sm font-medium">
              {t("Se hur det fungerar", "See how it works")} <ArrowDownRight className="size-4" />
            </a>
          </Reveal>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:pt-10">
          <Reveal delay={0.4} y={40}>
            <LiveQueue />
            <Fiction />
          </Reveal>
        </div>

        <div className="col-span-12 mt-6 grid grid-cols-2 border-t md:grid-cols-4" style={{ borderColor: "var(--ink)" }}>
          {[
            { v: <Counter to={36} />, l: t("Caesar-kolumner läses, sorteras och skyddas automatiskt", "Caesar columns read, sorted and protected automatically") },
            { v: <Counter to={0} />, l: t("personuppgifter till AI utan Almis godkännande", "personal data sent to AI without Almi's approval") },
            { v: <><Counter to={100} /> %</>, l: t("av spärrade företag stoppas före varje export", "of blocked companies stopped before every export") },
            { v: <><Counter to={3.9} decimals={1} /> s</>, l: t("från klick till svensk samtalsbrief", "from click to Swedish call briefing") },
          ].map((s, i) => (
            <Reveal key={i} delay={0.1 * i} className={`py-6 pr-6 ${i > 0 ? "md:border-l md:pl-6" : ""} ${i % 2 === 1 ? "border-l pl-6" : ""}`}>
              <div className="display text-6xl">{s.v}</div>
              <div className="mt-2 max-w-[22ch] text-sm" style={{ color: "var(--muted)" }}>{s.l}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
