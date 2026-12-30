"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ChapterHeader, EASE, Fiction, Reveal, Section, StatusChip, useT } from "./primitives";

type Mark = { x: number; year: string; sv: string; en: string; kind: "almi" | "signal"; srcSv?: string; srcEn?: string };

const MARKS: Mark[] = [
  { x: 4, year: "2022", sv: "Utvecklingsdialog Starta", en: "Development dialogue — Start", kind: "almi" },
  { x: 24, year: "2023", sv: "Mikrolån", en: "Microloan", kind: "almi" },
  { x: 44, year: "2024", sv: "Hållbarhetsdialog", en: "Sustainability dialogue", kind: "almi" },
  { x: 66, year: "okt 2026", sv: "Rekryterar 3 snickare", en: "Hiring 3 carpenters", kind: "signal", srcSv: "Platsbanken", srcEn: "Job board" },
  { x: 80, year: "nov 2026", sv: "Bygglov för ny verkstad", en: "Permit for new workshop", kind: "signal", srcSv: "Kommunens anslagstavla", srcEn: "Municipal notice" },
];

const LADDER: [string, string][] = [
  ["Utvecklingsdialog Starta", "Dialogue — Start"],
  ["Mikrolån", "Microloan"],
  ["Utvecklingsdialog Växa", "Dialogue — Grow"],
  ["Företagslån", "Business loan"],
  ["Tillväxtlån för innovativa företag", "Growth loan, innovative firms"],
];

export function Reactivation() {
  const t = useT();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });

  return (
    <Section id="reaktivering">
      <ChapterHeader
        n="02"
        kicker={t("Reaktiveringsmotorn", "Reactivation engine")}
        title={<>{t("Vi vet var relationen slutade.", "We know where the relationship ended.")} <em style={{ color: "var(--signal)" }}>{t("Och vad som hänt sedan.", "And what has happened since.")}</em></>}
        status={["planned"]}
      >
        {t(
          "Almis tjänstehistorik kombineras med verifierade signaler från godkända källor. Resultatet är inte en gissning om behov — utan en välgrundad anledning att ringa just nu.",
          "Almi's service history is combined with verified signals from approved sources. The result is not a guess about need — it is a well-founded reason to call right now.",
        )}
      </ChapterHeader>

      <div ref={ref} className="marks mt-16 border bg-[var(--paper)] p-6 md:p-10" style={{ borderColor: "var(--ink)" }}>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <div className="eyebrow" style={{ color: "var(--muted)" }}>KundID 418203 · Göteborg · {t("Bygg, 5–9 anställda", "Construction, 5–9 staff")}</div>
            <div className="display mt-2 text-4xl md:text-5xl">Brattholm Snickeri AB</div>
          </div>
          <div className="flex gap-5 text-xs" style={{ color: "var(--muted)" }}>
            <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: "var(--ink)" }} />{t("Almi-historik", "Almi history")}</span>
            <span className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: "var(--signal)" }} />{t("Verifierad signal", "Verified signal")}</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-14 h-[260px] md:h-[230px]">
          <div className="absolute top-1/2 left-0 h-px w-full" style={{ background: "var(--rule)" }} />
          <motion.div
            className="absolute top-1/2 left-0 h-[2px] w-full origin-left"
            style={{ background: "var(--ink)", scaleX: reduce ? 1 : progress }}
          />
          {/* Inactive gap */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute top-1/2 -translate-y-1/2"
            style={{ left: "52%", width: "16%" }}
          >
            <div className="h-6 w-full" style={{ backgroundImage: "repeating-linear-gradient(135deg, var(--rule) 0 1px, transparent 1px 7px)" }} />
            <div className="eyebrow mt-2 text-center" style={{ color: "var(--muted)" }}>{t("25 månader utan kontakt", "25 months without contact")}</div>
          </motion.div>

          {MARKS.map((m, i) => {
            const above = m.kind === "almi";
            return (
              <motion.div
                key={m.sv}
                className="absolute w-[150px] -translate-x-1/2 md:w-[180px]"
                style={{ left: `${m.x + 6}%`, top: above ? 0 : "calc(50% + 18px)" }}
                initial={reduce ? false : { opacity: 0, y: above ? 12 : -12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.18 }}
              >
                <div className={above ? "flex h-[calc(130px-18px)] flex-col justify-end md:h-[calc(115px-18px)]" : ""}>
                  <div className="mono text-xs" style={{ color: "var(--muted)" }}>{m.year}</div>
                  <div className="mt-1 text-[15px] leading-snug font-medium">{t(m.sv, m.en)}</div>
                  {m.srcSv && (
                    <div className="mt-1 inline-flex items-center gap-1 text-xs" style={{ color: "var(--pine)" }}>
                      {t("Källa", "Source")}: {t(m.srcSv, m.srcEn ?? "")} <ArrowUpRight className="size-3" />
                    </div>
                  )}
                </div>
                <span
                  className={`absolute left-1/2 size-3.5 -translate-x-1/2 rounded-full border-2 ${above ? "-bottom-[25px]" : "-top-[25px]"}`}
                  style={{ background: m.kind === "signal" ? "var(--signal)" : "var(--ink)", borderColor: "var(--paper)" }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Hypothesis */}
        <div className="mt-10 grid grid-cols-12 gap-6 border-t pt-8">
          <Reveal className="col-span-12 md:col-span-7">
            <div className="flex items-center gap-3">
              <span className="eyebrow" style={{ color: "var(--signal)" }}>{t("Nästa steg — hypotes", "Next step — hypothesis")}</span>
              <span className="eyebrow" style={{ color: "var(--muted)" }}>{t("bekräftas i samtalet", "confirmed on the call")}</span>
            </div>
            <p className="display mt-3 text-3xl leading-tight md:text-4xl">
              {t(
                "Från mikrolån till nästa fas: expansion med ny verkstad och fler anställda.",
                "From microloan to the next phase: expansion with a new workshop and more staff.",
              )}
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>
              {t(
                "Relevanta samtalsämnen: Utveckla befintlig affär, finansiering för tillväxt. Inga belopp eller kreditdata används — bara vilka tjänster kunden tidigare tagit del av.",
                "Relevant topics: develop existing business, growth financing. No amounts or credit data are used — only which services the customer has used before.",
              )}
            </p>
          </Reveal>
          <Reveal delay={0.15} className="col-span-12 md:col-span-5">
            <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Almis tjänstetrappa", "Almi's service ladder")}</div>
            <ol className="mt-4 space-y-0">
              {LADDER.map(([sv, en], i) => {
                const done = i <= 1;
                const next = i === 2;
                return (
                  <li key={sv} className="flex items-center gap-4 border-b py-2.5 last:border-0">
                    <span className="mono w-6 text-xs" style={{ color: "var(--muted)" }}>{i + 1}</span>
                    <span className="flex-1 text-[15px]" style={{ color: done ? "var(--muted)" : "var(--ink)", textDecoration: done ? "line-through" : undefined }}>
                      {t(sv, en)}
                    </span>
                    {next && <span className="eyebrow pulse rounded-full px-2 py-0.5 text-white" style={{ background: "var(--signal)" }}>{t("Nästa", "Next")}</span>}
                    {done && <span className="eyebrow" style={{ color: "var(--muted)" }}>{t("Genomförd", "Done")}</span>}
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <Fiction />
        <StatusChip status="planned" />
      </div>
    </Section>
  );
}
