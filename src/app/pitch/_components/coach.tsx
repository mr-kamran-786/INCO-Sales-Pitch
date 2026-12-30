"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { CalendarCheck, Check, Mic, PhoneCall, RotateCcw, Sparkles } from "lucide-react";
import { ChapterHeader, EASE, Fiction, Section, StatusChip, Typewriter, useT } from "./primitives";

const CHECKS: [string, string][] = [
  ["Informerat att INCO ringer på uppdrag av Almi", "Disclosed INCO calls on behalf of Almi"],
  ["Talar med beslutsfattare", "Speaking with decision-maker"],
  ["Konkret utvecklingsplan beskriven", "Concrete development plan described"],
  ["Behovet ligger inom Almis erbjudande", "Need fits Almi's offering"],
  ["Ja till möte med rådgivare", "Agreed to meet an advisor"],
  ["Tid och mötesform bekräftad", "Time and format confirmed"],
];

function useTimer(running: boolean) {
  const [s, setS] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setS((x) => x + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  return [`${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`, () => setS(0)] as const;
}

export function Coach() {
  const t = useT();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-25% 0px" });
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0); // 0 idle, 1 opener, 2 customer, 3 detect, 4 suggest, 5 checks, 6 booked
  const [checks, setChecks] = useState(0);
  const [time, resetTime] = useTimer(step > 0 && step < 6);
  const started = inView || !!reduce;

  useEffect(() => {
    if (started && step === 0) {
      const id = window.setTimeout(() => setStep(1), 500);
      return () => window.clearTimeout(id);
    }
  }, [started, step, run]);

  useEffect(() => {
    const delays: Record<number, number> = { 2: 1300, 3: 1100, 4: 2600 };
    if (step in delays) {
      const id = window.setTimeout(() => setStep((s) => s + 1), reduce ? 0 : delays[step]);
      return () => window.clearTimeout(id);
    }
    if (step === 5) {
      if (checks >= CHECKS.length) {
        const id = window.setTimeout(() => setStep(6), 500);
        return () => window.clearTimeout(id);
      }
      const id = window.setTimeout(() => setChecks((c) => c + 1), reduce ? 0 : 380);
      return () => window.clearTimeout(id);
    }
  }, [step, checks, reduce]);

  const replay = () => {
    setChecks(0);
    resetTime();
    setStep(0);
    setRun((r) => r + 1);
  };

  const opener = t(
    "Hej Johan, jag heter Sara och ringer från INCO på uppdrag av Almi. Ni hade en hållbarhetsdialog med Almi 2024, och nu ser jag att ni rekryterar snickare — hur ser planerna ut framåt?",
    "Hi Johan, I'm Sara calling from INCO on behalf of Almi. You had a sustainability dialogue with Almi in 2024, and I see you're now hiring carpenters — what are your plans going forward?",
  );

  return (
    <Section id="samtal" dark>
      <ChapterHeader
        dark
        n="04"
        kicker={t("Samtalscoachen", "Call coach")}
        title={<>{t("Agenten leder samtalet.", "The agent leads the call.")} <em style={{ color: "var(--signal)" }}>{t("Coachen har alltid nästa replik.", "The coach always has the next line.")}</em></>}
        status={["live", "planned"]}
      >
        {t(
          "Svensk öppningsfras, frågor och invändningshantering byggda på verifierade fakta — redo innan luren lyfts. Nästa steg: realtidsstöd under samtalet, med kundens samtycke.",
          "Swedish opener, questions and objection handling built on verified facts — ready before the phone is lifted. Next: real-time support during the call, with the customer's consent.",
        )}
      </ChapterHeader>

      <div ref={ref} className="mt-16 grid grid-cols-12 gap-4">
        {/* Call panel */}
        <div className="col-span-12 rounded-[3px] border p-5 lg:col-span-3" style={{ background: "var(--night-2)" }}>
          <div className="eyebrow" style={{ color: "var(--night-muted)" }}>{t("Pågående samtal", "Active call")}</div>
          <div className="display mt-3 text-3xl leading-tight">Brattholm Snickeri AB</div>
          <div className="mt-1 text-sm" style={{ color: "var(--night-muted)" }}>Johan · VD · Göteborg</div>
          <div className="mt-6 flex items-center gap-3">
            <span className={`grid size-10 place-items-center rounded-full ${step > 0 && step < 6 ? "pulse" : ""}`} style={{ background: step >= 6 ? "#2f7d5c" : "var(--signal)" }}>
              <PhoneCall className="size-4 text-white" />
            </span>
            <div>
              <div className="mono text-2xl tabular-nums">{time}</div>
              <div className="eyebrow" style={{ color: "var(--night-muted)" }}>{step >= 6 ? t("Avslutat", "Ended") : t("Via Puzzel", "Via Puzzel")}</div>
            </div>
          </div>
          <div className="mt-6 space-y-2 border-t pt-4 text-xs" style={{ color: "var(--night-muted)" }}>
            <div className="flex items-center gap-2"><Mic className="size-3.5" /> {t("Transkribering endast med samtycke", "Transcription only with consent")}</div>
            <div>{t("Prioritet", "Priority")}: <span className="mono" style={{ color: "var(--night-text)" }}>83 · {t("Hög", "High")}</span></div>
          </div>
          <button type="button" onClick={replay} className="eyebrow mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 hover:bg-white/5">
            <RotateCcw className="size-3" /> {t("Spela igen", "Replay")}
          </button>
        </div>

        {/* Conversation */}
        <div className="col-span-12 rounded-[3px] border p-5 lg:col-span-6" style={{ background: "var(--night-2)" }}>
          <div className="flex items-center justify-between">
            <div className="eyebrow" style={{ color: "var(--night-muted)" }}>{t("Samtalsflöde", "Conversation")}</div>
            <StatusChip status="planned" dark />
          </div>
          <div className="mt-5 min-h-[340px] space-y-4" key={run}>
            {step >= 1 && (
              <div>
                <div className="eyebrow mb-1.5" style={{ color: "var(--signal)" }}>{t("Föreslagen öppning", "Suggested opener")}</div>
                <div className="border-l-2 pl-4 text-[17px] leading-relaxed" style={{ borderColor: "var(--signal)" }} lang={t("sv", "en")}>
                  <Typewriter text={opener} speed={reduce ? 0 : 18} onDone={() => setStep((s) => (s === 1 ? 2 : s))} />
                </div>
              </div>
            )}
            <AnimatePresence>
              {step >= 3 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="ml-auto max-w-[80%]">
                  <div className="eyebrow mb-1.5 text-right" style={{ color: "var(--night-muted)" }}>Johan</div>
                  <div className="rounded-[3px] px-4 py-3 text-[15px]" style={{ background: "rgb(255 255 255 / 0.06)" }}>
                    {t("Det låter intressant, men vi har redan en bank som sköter sånt.", "Sounds interesting, but we already have a bank for that.")}
                  </div>
                </motion.div>
              )}
              {step >= 4 && (
                <motion.div key="detect" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: EASE }}>
                  <span className="eyebrow inline-flex items-center gap-2 rounded-full px-2.5 py-1" style={{ background: "rgb(255 77 23 / 0.15)", color: "#ffb59c" }}>
                    <Sparkles className="size-3" /> {t("Invändning: har redan bank", "Objection: already has a bank")}
                  </span>
                  <div className="mt-3 rounded-[3px] border p-4" style={{ borderColor: "rgb(255 77 23 / 0.4)" }}>
                    <div className="eyebrow mb-2" style={{ color: "var(--night-muted)" }}>{t("Förslag på svar", "Suggested reply")}</div>
                    <p className="text-[15px] leading-relaxed" lang={t("sv", "en")}>
                      {t(
                        "Vad bra. Almi arbetar ofta tillsammans med bankerna och kompletterar med rådgivning när ett företag växer. Ett kort möte ger er en bild av vad som finns — utan förpliktelser.",
                        "Great. Almi often works alongside banks and complements them with advice when a company grows. A short meeting shows you what's available — no obligation.",
                      )}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Checklist + booking */}
        <div className="col-span-12 space-y-4 lg:col-span-3">
          <div className="rounded-[3px] border p-5" style={{ background: "var(--night-2)" }}>
            <div className="eyebrow" style={{ color: "var(--night-muted)" }}>{t("Kvalificering", "Qualification")} · {checks}/{CHECKS.length}</div>
            <ul className="mt-4 space-y-2.5">
              {CHECKS.map(([sv, en], i) => {
                const on = i < checks;
                return (
                  <li key={sv} className="flex items-start gap-2.5 text-[13.5px] leading-snug" style={{ color: on ? "var(--night-text)" : "var(--night-muted)" }}>
                    <motion.span
                      className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[2px] border"
                      animate={{ background: on ? "#2f7d5c" : "rgb(0 0 0 / 0)", borderColor: on ? "#2f7d5c" : "rgb(255 255 255 / 0.25)" }}
                      transition={{ duration: 0.25 }}
                    >
                      {on && <Check className="size-3 text-white" />}
                    </motion.span>
                    {t(sv, en)}
                  </li>
                );
              })}
            </ul>
          </div>
          <AnimatePresence>
            {step >= 6 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="rounded-[3px] p-5"
                style={{ background: "var(--paper)", color: "var(--ink)" }}
              >
                <div className="flex items-center gap-2">
                  <CalendarCheck className="size-4" style={{ color: "var(--pine)" }} />
                  <span className="eyebrow" style={{ color: "var(--pine)" }}>{t("Möte bokat", "Meeting booked")}</span>
                </div>
                <div className="display mt-2 text-3xl leading-tight">{t("Tors 10 dec, 10.00", "Thu 10 Dec, 10:00")}</div>
                <div className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{t("Videomöte · inväntar Almis bekräftelse", "Video · awaiting Almi's confirmation")}</div>
                <div className="mt-4 border-t pt-3 text-sm">
                  <span style={{ color: "var(--muted)" }}>{t("Rådgivare", "Advisor")}: </span>
                  Karin Wästberg
                  <div className="eyebrow mt-1" style={{ color: "var(--signal)" }}>{t("Samma rådgivare som 2024", "Same advisor as in 2024")}</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Fiction dark />
    </Section>
  );
}
