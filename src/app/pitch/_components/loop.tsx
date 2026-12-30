"use client";

import { motion, useReducedMotion } from "motion/react";
import { ChapterHeader, EASE, Reveal, Section, StatusChip, useT, type Status } from "./primitives";

const R = 190;
const C = 240;

export function Loop() {
  const t = useT();
  const reduce = useReducedMotion();
  const nodes: { sv: string; en: string; subSv: string; subEn: string; status: Status }[] = [
    { sv: "Caesar-export", en: "Caesar export", subSv: "Almi skickar listan", subEn: "Almi sends the list", status: "live" },
    { sv: "INCO Intelligence", en: "INCO Intelligence", subSv: "Rensar, prioriterar, förbereder", subEn: "Cleans, prioritises, prepares", status: "live" },
    { sv: "Puzzel", en: "Puzzel", subSv: "Agenterna ringer", subEn: "Agents call", status: "live" },
    { sv: "Utfall in", en: "Outcomes in", subSv: "Varje samtal stäms av", subEn: "Every call reconciled", status: "live" },
    { sv: "Återrapport till Almi", en: "Report back to Almi", subSv: "Accepterade & genomförda möten", subEn: "Accepted & attended meetings", status: "planned" },
  ];
  const pos = (i: number) => {
    const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
    return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
  };
  const guarantees: [string, string][] = [
    ["Samma fil två gånger ger inga dubbletter", "Uploading a file twice creates no duplicates"],
    ["Okända utfallskoder stoppas — de gissas aldrig", "Unknown outcome codes are held — never guessed"],
    ["Spärrar kontrolleras vid varje export", "Blocks are re-checked at every export"],
    ["Bokat, accepterat och genomfört hålls isär", "Booked, accepted and attended are kept apart"],
    ["Varje steg loggas med vem, vad och när", "Every step logged with who, what and when"],
  ];

  return (
    <Section id="kretslopp" dark>
      <ChapterHeader
        dark
        n="06"
        kicker={t("Kretsloppet", "The loop")}
        title={<>{t("Från Almis lista", "From Almi's list")} <em style={{ color: "var(--signal)" }}>{t("tillbaka till Almi.", "back to Almi.")}</em></>}
        status={["live", "planned"]}
      >
        {t(
          "Fungerar med Puzzel redan idag via filer — utan integrationsprojekt. När Puzzels API är verifierat kopplas det in, utan att arbetssättet ändras.",
          "Works with Puzzel today through files — no integration project. When Puzzel's API is verified it plugs in without changing the way of working.",
        )}
      </ChapterHeader>

      <div className="mt-16 grid grid-cols-12 items-center gap-10">
        <div className="col-span-12 lg:col-span-7">
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <svg viewBox="0 0 480 480" className="absolute inset-0 size-full" aria-hidden>
              <circle cx={C} cy={C} r={R} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeDasharray="2 6" />
              <motion.circle
                cx={C}
                cy={C}
                r={R}
                fill="none"
                stroke="var(--signal)"
                strokeWidth={1.5}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2.4, ease: EASE }}
                style={{ rotate: -90, transformOrigin: "50% 50%" }}
              />
            </svg>
            {/* travelling token */}
            {!reduce && (
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, ease: "linear", repeat: Infinity }}
                aria-hidden
              >
                <span
                  className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{ left: "50%", top: `${((C - R) / 480) * 100}%`, background: "var(--signal)", boxShadow: "0 0 0 6px rgb(255 77 23 / 0.18)" }}
                />
              </motion.div>
            )}
            {nodes.map((n, i) => {
              const p = pos(i);
              return (
                <motion.div
                  key={n.sv}
                  className="absolute w-[150px] -translate-x-1/2 -translate-y-1/2 text-center"
                  style={{ left: `${(p.x / 480) * 100}%`, top: `${(p.y / 480) * 100}%` }}
                  initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.4 + i * 0.35 }}
                >
                  <div className="mx-auto mb-2 grid size-9 place-items-center rounded-full border text-xs" style={{ background: "var(--night)", borderColor: n.status === "planned" ? "rgb(255 255 255 / 0.35)" : "var(--signal)" }}>
                    <span className="mono">{i + 1}</span>
                  </div>
                  <div className="text-[15px] font-medium">{t(n.sv, n.en)}</div>
                  <div className="text-xs" style={{ color: "var(--night-muted)" }}>{t(n.subSv, n.subEn)}</div>
                </motion.div>
              );
            })}
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="display text-5xl italic">{t("Inget tappas.", "Nothing lost.")}</div>
                <div className="eyebrow mt-2" style={{ color: "var(--night-muted)" }}>{t("Varje rad kan spåras", "Every row traceable")}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5">
          <ul className="border-t">
            {guarantees.map(([sv, en], i) => (
              <Reveal as="li" key={sv} delay={i * 0.08} className="flex items-baseline gap-4 border-b py-4">
                <span className="mono text-xs" style={{ color: "var(--signal)" }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg">{t(sv, en)}</span>
              </Reveal>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <StatusChip status="live" dark />
            <span className="eyebrow self-center" style={{ color: "var(--night-muted)" }}>{t("Puzzel via fil", "Puzzel via files")}</span>
            <StatusChip status="planned" dark />
            <span className="eyebrow self-center" style={{ color: "var(--night-muted)" }}>{t("Puzzel-API & återrapport till Caesar", "Puzzel API & report back to Caesar")}</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
