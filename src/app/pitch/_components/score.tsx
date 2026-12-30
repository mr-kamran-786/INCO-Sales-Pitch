"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { ChapterHeader, Counter, EASE, Fiction, Reveal, Section, useT } from "./primitives";

const GATES: [string, string][] = [
  ["Kampanj med godkänd rättslig grund", "Campaign with approved legal basis"],
  ["Ingen spärr eller invändning", "No do-not-contact or objection"],
  ["Bolaget är aktivt", "Company is active"],
  ["Inom Almis region och målgrupp", "Within Almi's region and target group"],
  ["Kontaktbar person finns", "A contactable person exists"],
];

const PARTS: { sv: string; en: string; max: number; pts: number; whySv: string; whyEn: string }[] = [
  { sv: "Passform mot Almis uppdrag", en: "Fit with Almi's mandate", max: 25, pts: 22, whySv: "Bygg · 5–9 anställda · Göteborg", whyEn: "Construction · 5–9 staff · Gothenburg" },
  { sv: "Belagt utvecklingsbehov", en: "Evidenced development need", max: 30, pts: 26, whySv: "Bygglov ny verkstad (verifierad)", whyEn: "Workshop permit (verified)" },
  { sv: "Färska tillväxtsignaler", en: "Fresh growth signals", max: 20, pts: 18, whySv: "Rekryterar 3 snickare, 34 dagar sedan", whyEn: "Hiring 3 carpenters, 34 days ago" },
  { sv: "Nåbarhet & beslutsfattare", en: "Reachability & decision-maker", max: 15, pts: 11, whySv: "VD med direktnummer", whyEn: "CEO with direct number" },
  { sv: "Kampanjprioritet", en: "Campaign priority", max: 10, pts: 6, whySv: "Almi-prioritet 3 av 5", whyEn: "Almi priority 3 of 5" },
];

export function Score() {
  const t = useT();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const go = inView || !!reduce;
  const total = PARTS.reduce((a, p) => a + p.pts, 0);

  return (
    <Section id="prioritet" className="bg-[var(--paper-2)]">
      <ChapterHeader
        n="03"
        kicker={t("Prioritering", "Prioritisation")}
        title={<>{t("Ett poängtal du kan", "A score you can")} <em style={{ color: "var(--signal)" }}>{t("ifrågasätta.", "question.")}</em></>}
        status={["live"]}
      >
        {t(
          "Först spärrar, sedan poäng. Varje poäng har ett skäl, ett datum och en källa. Saknas belägg blir det noll poäng — aldrig en gissning. AI kan aldrig ensam avgöra om ett företag ska ringas.",
          "Gates first, then points. Every point has a reason, a date and a source. No evidence means zero points — never a guess. AI can never decide on its own whether a company is called.",
        )}
      </ChapterHeader>

      <div ref={ref} className="mt-16 grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
          <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Steg 1 · Spärrar", "Step 1 · Gates")}</div>
          <ul className="mt-5 space-y-3">
            {GATES.map(([sv, en], i) => (
              <motion.li
                key={sv}
                className="flex items-center gap-3 text-[15px]"
                initial={{ opacity: 0.25 }}
                animate={go ? { opacity: 1 } : {}}
                transition={{ delay: 0.2 + i * 0.22, duration: 0.4 }}
              >
                <motion.span
                  className="grid size-6 place-items-center rounded-full"
                  initial={{ background: "transparent", scale: 0.8 }}
                  animate={go ? { background: "var(--pine)", scale: 1 } : {}}
                  transition={{ delay: 0.2 + i * 0.22, duration: 0.35, ease: EASE }}
                  style={{ border: "1px solid var(--pine)" }}
                >
                  <Check className="size-3.5 text-white" />
                </motion.span>
                {t(sv, en)}
              </motion.li>
            ))}
          </ul>
          <p className="mt-6 max-w-xs text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            {t(
              "Faller ett villkor stoppas leadet med en tydlig förklaring. Okänd data stoppar aldrig — den ger bara en varning.",
              "If a condition fails, the lead stops with a clear explanation. Unknown data never blocks — it only warns.",
            )}
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="marks border bg-[var(--paper)] p-6 md:p-8" style={{ borderColor: "var(--ink)" }}>
            <div className="flex items-end justify-between gap-6 border-b pb-6">
              <div>
                <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Steg 2 · Poäng", "Step 2 · Score")} · Brattholm Snickeri AB</div>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="display text-8xl leading-none">{go ? <Counter to={total} duration={2.2} /> : 0}</span>
                  <span className="mono text-sm" style={{ color: "var(--muted)" }}>/ 100</span>
                </div>
              </div>
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={go ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 2.4, duration: 0.6, ease: EASE }}
                className="eyebrow rounded-full px-3 py-1.5 text-white"
                style={{ background: "var(--signal)" }}
              >
                {t("Hög prioritet", "High priority")}
              </motion.span>
            </div>
            <ul className="mt-6 space-y-5">
              {PARTS.map((p, i) => (
                <li key={p.sv}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[15px] font-medium">{t(p.sv, p.en)}</span>
                    <span className="mono text-sm tabular-nums">
                      {p.pts}<span style={{ color: "var(--muted)" }}> / {p.max}</span>
                    </span>
                  </div>
                  <div className="relative mt-2 h-[6px]" style={{ background: "var(--paper-2)", width: `${(p.max / 30) * 100}%` }}>
                    <motion.div
                      className="absolute inset-y-0 left-0 origin-left"
                      style={{ background: "var(--ink)", width: `${(p.pts / p.max) * 100}%` }}
                      initial={{ scaleX: 0 }}
                      animate={go ? { scaleX: 1 } : {}}
                      transition={{ delay: 1.2 + i * 0.15, duration: 1, ease: EASE }}
                    />
                  </div>
                  <motion.div
                    className="mono mt-1.5 text-xs"
                    style={{ color: "var(--muted)" }}
                    initial={{ opacity: 0 }}
                    animate={go ? { opacity: 1 } : {}}
                    transition={{ delay: 1.6 + i * 0.15 }}
                  >
                    ↳ {t(p.whySv, p.whyEn)}
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <Fiction />
            <span className="eyebrow" style={{ color: "var(--muted)" }}>{t("Vikterna 25/30/20/15/10 kan justeras per kampanj — varje ändring versioneras", "Weights 25/30/20/15/10 adjustable per campaign — every change is versioned")}</span>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
