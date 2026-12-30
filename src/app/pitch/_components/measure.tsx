"use client";

import { motion, useReducedMotion } from "motion/react";
import { ChapterHeader, Counter, EASE, Fiction, Reveal, Section, useT } from "./primitives";

// Illustrative pilot curves: ALMI-accepted meetings per 100 connected calls, weeks 1–8.
const CONTROL = [6.1, 6.4, 6.0, 6.6, 6.3, 6.7, 6.5, 6.8];
const ASSISTED = [6.3, 7.4, 8.2, 8.9, 9.6, 10.1, 10.6, 11.2];
const W = 640;
const H = 300;
const PAD = { l: 40, r: 20, t: 20, b: 34 };
const X = (i: number) => PAD.l + (i / (CONTROL.length - 1)) * (W - PAD.l - PAD.r);
const Y = (v: number) => PAD.t + (1 - (v - 4) / (13 - 4)) * (H - PAD.t - PAD.b);
const line = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
const band = (vals: number[], spread: (i: number) => number) =>
  `${vals.map((v, i) => `${i ? "L" : "M"}${X(i)},${Y(v + spread(i))}`).join(" ")} ${[...vals]
    .map((v, i) => ({ v, i }))
    .reverse()
    .map(({ v, i }) => `L${X(i)},${Y(v - spread(i))}`)
    .join(" ")} Z`;

function Chart() {
  const t = useT();
  const reduce = useReducedMotion();
  const draw = { initial: reduce ? false : { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true, margin: "-20% 0px" } } as const;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={t("Illustration: accepterade möten per 100 samtal, assisterad grupp jämfört med kontrollgrupp", "Illustration: accepted meetings per 100 calls, assisted vs control")}>
      {[4, 7, 10, 13].map((v) => (
        <g key={v}>
          <line x1={PAD.l} x2={W - PAD.r} y1={Y(v)} y2={Y(v)} stroke="var(--rule)" />
          <text x={PAD.l - 10} y={Y(v) + 4} textAnchor="end" fontSize="11" fill="var(--muted)" className="mono">{v}</text>
        </g>
      ))}
      {CONTROL.map((_, i) => (
        <text key={i} x={X(i)} y={H - 10} textAnchor="middle" fontSize="11" fill="var(--muted)" className="mono">{t("v", "w")}{i + 1}</text>
      ))}
      <motion.path
        d={band(ASSISTED, (i) => 0.6 + i * 0.12)}
        fill="var(--signal)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.12 }}
        viewport={{ once: true }}
        transition={{ delay: 1.4, duration: 1 }}
      />
      <motion.path d={line(CONTROL)} fill="none" stroke="var(--muted)" strokeWidth={2} strokeDasharray="5 5" {...draw} transition={{ duration: 1.6, ease: EASE }} />
      <motion.path d={line(ASSISTED)} fill="none" stroke="var(--signal)" strokeWidth={2.5} {...draw} transition={{ duration: 1.8, ease: EASE, delay: 0.3 }} />
      <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 2 }}>
        <circle cx={X(7)} cy={Y(11.2)} r={5} fill="var(--signal)" />
        <text x={X(7) - 10} y={Y(11.2) - 12} textAnchor="end" fontSize="12" fill="var(--ink)">{t("Med INCO Intelligence", "With INCO Intelligence")}</text>
        <text x={X(7) - 10} y={Y(6.8) + 22} textAnchor="end" fontSize="12" fill="var(--muted)">{t("Kontrollgrupp", "Control group")}</text>
      </motion.g>
    </svg>
  );
}

export function Measure() {
  const t = useT();
  const reduce = useReducedMotion();
  const funnel: { sv: string; en: string; v: number }[] = [
    { sv: "Ringda samtal", en: "Calls made", v: 1000 },
    { sv: "Kontakt", en: "Connected", v: 460 },
    { sv: "Bokade möten", en: "Booked", v: 58 },
    { sv: "Accepterade av Almi", en: "Accepted by Almi", v: 46 },
    { sv: "Genomförda", en: "Attended", v: 41 },
  ];
  return (
    <Section id="matning">
      <ChapterHeader
        n="07"
        kicker={t("Mätning", "Measurement")}
        title={<>{t("Vi mäter möten Almi vill ha.", "We measure meetings Almi wants.")} <em style={{ color: "var(--signal)" }}>{t("Inte samtal.", "Not calls.")}</em></>}
        status={["live"]}
      >
        {t(
          "Huvudmåttet är accepterade möten per 100 samtal med kontakt. En kontrollgrupp lottas innan någon ringer, så effekten kan visas med osäkerhetsintervall — inte bara påstås.",
          "The headline metric is accepted meetings per 100 connected calls. A control group is drawn before anyone calls, so the effect can be shown with confidence intervals — not just claimed.",
        )}
      </ChapterHeader>

      <div className="mt-16 grid grid-cols-12 gap-6">
        <div className="marks col-span-12 border bg-[var(--paper)] p-6 lg:col-span-8" style={{ borderColor: "var(--ink)" }}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Accepterade möten per 100 samtal med kontakt", "Accepted meetings per 100 connected calls")}</div>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="display text-6xl"><Counter to={11.2} decimals={1} /></span>
                <span className="mono text-sm" style={{ color: "var(--signal)" }}>+4,4 {t("mot kontroll", "vs control")}</span>
              </div>
            </div>
            <span className="eyebrow rounded-full border px-3 py-1" style={{ color: "var(--muted)" }}>{t("Illustration — mäts i piloten", "Illustration — measured in the pilot")}</span>
          </div>
          <div className="mt-6"><Chart /></div>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Hela tratten, alltid synlig", "The whole funnel, always visible")}</div>
          <ul className="mt-5 space-y-4">
            {funnel.map((f, i) => (
              <li key={f.sv}>
                <div className="flex items-baseline justify-between text-[15px]">
                  <span>{t(f.sv, f.en)}</span>
                  <span className="mono tabular-nums"><Counter to={f.v} /></span>
                </div>
                <div className="mt-1.5 h-[6px]" style={{ background: "var(--paper-2)" }}>
                  <motion.div
                    className="h-full origin-left"
                    style={{ width: `${Math.max(3, (f.v / 1000) * 100)}%`, background: i >= 3 ? "var(--signal)" : "var(--ink)" }}
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.2 + i * 0.12 }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <p className="mt-8 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {t(
                "Om antalet bokningar ökar men andelen accepterade sjunker, syns det direkt. Kvalitet styr — inte volym.",
                "If bookings rise but the accepted share falls, it shows immediately. Quality steers — not volume.",
              )}
            </p>
          </Reveal>
          <Fiction />
        </div>
      </div>
    </Section>
  );
}
