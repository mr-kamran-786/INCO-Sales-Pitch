"use client";

import { useRef, useState, useEffect } from "react";
import { LayoutGroup, motion, useInView, useReducedMotion } from "motion/react";
import { FileSpreadsheet, Lock, ShieldCheck } from "lucide-react";
import { ChapterHeader, EASE, Fiction, Reveal, Section, StatusChip, useT } from "./primitives";

// Real column headers of Almi's Caesar export (names only — no data).
const LANES: { key: string; sv: string; en: string; noteSv: string; noteEn: string; cols: string[]; locked?: boolean }[] = [
  {
    key: "company", sv: "Företaget", en: "The company", noteSv: "Grund för prioritering", noteEn: "Basis for prioritisation",
    cols: ["Bolag", "Org nr/Personnr", "Bransch", "SNI-Beskrivning", "Antal anställda (intervall)", "Etableringsår", "Ort", "Län/kommun", "KundID"],
  },
  {
    key: "history", sv: "Almi-historiken", en: "Almi history", noteSv: "Det ingen annan har", noteEn: "What nobody else has",
    cols: ["Tjänstetyp", "Tjänsteprocess", "Inriktning", "Leveransformat", "Startdatum", "Slutdatum", "Kredittyp", "Almiprojekt", "Huvudansvarig"],
  },
  {
    key: "contact", sv: "Kontakt — skyddad", en: "Contact — protected", noteSv: "Bara agenten ser, aldrig AI", noteEn: "Agent only, never AI",
    cols: ["Kontaktperson", "Förnamn", "Telefon", "Mobilnummer + landsnummer", "Fast telefon (ej mobilnummer)", "E-post"],
  },
  {
    key: "stays", sv: "Stannar hos Almi", en: "Stays with Almi", noteSv: "Importeras inte", noteEn: "Never imported", locked: true,
    cols: ["Beviljat belopp", "Aktuell kapitalskuld", "Försumbart stöd", "Kön kontaktperson", "Juridiskt kön", "Värde", "Pris", "Fakturerad"],
  },
];
const ALL = LANES.flatMap((l) => l.cols.map((c) => ({ c, lane: l.key })));
// Deterministic "scrambled" order for the unsorted pile.
const PILE = [...ALL].sort((a, b) => ((a.c.length * 7) % 11) - ((b.c.length * 7) % 11) || a.c.localeCompare(b.c));

function Chip({ c, locked }: { c: string; locked?: boolean }) {
  return (
    <motion.span
      layoutId={`col-${c}`}
      transition={{ layout: { duration: 0.9, ease: EASE } }}
      className="mono inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-1 text-[11.5px] whitespace-nowrap"
      style={{
        borderColor: locked ? "rgb(255 77 23 / 0.45)" : "var(--night-rule)",
        color: locked ? "#ffb59c" : "var(--night-text)",
        background: locked ? "rgb(255 77 23 / 0.07)" : "var(--night-2)",
      }}
    >
      {locked && <Lock className="size-3" />}
      {c}
    </motion.span>
  );
}

function ColumnSorter() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-25% 0px" });
  const reduce = useReducedMotion();
  const [userSorted, setSorted] = useState(false);
  const sorted = userSorted || !!reduce;
  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setTimeout(() => setSorted(true), 900);
    return () => window.clearTimeout(id);
  }, [inView, reduce]);

  return (
    <div ref={ref}>
      <LayoutGroup>
        <div className="rounded-[3px] border p-4" style={{ background: "var(--night-2)" }}>
          <div className="flex items-center justify-between">
            <span className="mono inline-flex items-center gap-2 text-xs" style={{ color: "var(--night-muted)" }}>
              <FileSpreadsheet className="size-4" /> Göteborg_inaktiva.xlsx · {t("blad", "sheet")} “Caesar” · 36 {t("kolumner", "columns")}
            </span>
            <button
              type="button"
              onClick={() => setSorted((s) => !s)}
              className="eyebrow rounded-full border px-3 py-1 hover:bg-white/5"
              style={{ color: "var(--night-text)" }}
            >
              {sorted ? t("Visa råfil", "Show raw file") : t("Sortera", "Sort")}
            </button>
          </div>
          <div className="mt-4 flex min-h-[86px] flex-wrap gap-1.5">
            {!sorted && PILE.map(({ c, lane }) => <Chip key={c} c={c} locked={lane === "stays"} />)}
            {sorted && <span className="mono text-xs" style={{ color: "var(--night-muted)" }}>{t("→ fördelat i fyra fack", "→ sorted into four lanes")}</span>}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {LANES.map((l, i) => (
            <div
              key={l.key}
              className="rounded-[3px] border p-4"
              style={l.locked ? { borderColor: "rgb(255 77 23 / 0.35)" } : undefined}
            >
              <div className="flex flex-col gap-1">
                <div className="display text-2xl">
                  <span className="mono mr-2 text-xs" style={{ color: "var(--signal)" }}>{String(i + 1).padStart(2, "0")}</span>
                  {t(l.sv, l.en)}
                </div>
                <span className="eyebrow" style={{ color: l.locked ? "#ffb59c" : "var(--night-muted)" }}>{t(l.noteSv, l.noteEn)}</span>
              </div>
              <div className="mt-3 flex min-h-[64px] flex-wrap gap-1.5">
                {sorted && l.cols.map((c) => <Chip key={c} c={c} locked={l.locked} />)}
              </div>
            </div>
          ))}
        </div>
      </LayoutGroup>
    </div>
  );
}

function Consolidation() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-25% 0px" });
  const reduce = useReducedMotion();
  const merged = inView || !!reduce;
  const rows = [
    ["418203", "Utveckla ny affär", "2022-03", "2022-06"],
    ["418203", "Lån & garantier · Mikrolån", "2023-01", "2023-02"],
    ["418203", "Hållbar utveckling", "2024-04", "2024-09"],
  ];
  return (
    <div ref={ref} className="rounded-[3px] border p-5" style={{ background: "var(--night-2)" }}>
      <div className="flex items-center justify-between gap-3">
        <div className="eyebrow" style={{ color: "var(--night-muted)" }}>{t("En rad per tjänst → en kund", "One row per service → one customer")}</div>
        <StatusChip status="planned" dark />
      </div>
      <div className="relative mt-4">
        {rows.map((r, i) => (
          <motion.div
            key={i}
            className="mono grid grid-cols-[64px_1fr_auto] gap-3 border-b py-2 text-[12px]"
            style={{ color: "var(--night-muted)" }}
            animate={merged ? { opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 } : { opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 1.2 + i * 0.12 }}
          >
            <span>{r[0]}</span><span className="truncate" style={{ color: "var(--night-text)" }}>{r[1]}</span><span>{r[2]}</span>
          </motion.div>
        ))}
        <motion.div
          initial={false}
          animate={merged ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.8 }}
          className="mt-1"
        >
          <div className="flex items-baseline justify-between">
            <div className="display text-3xl">Brattholm Snickeri AB</div>
            <span className="mono text-xs" style={{ color: "var(--night-muted)" }}>KundID 418203</span>
          </div>
          <div className="relative mt-5 grid grid-cols-3 gap-3">
            <motion.span
              className="absolute top-[7px] left-0 h-px w-full origin-left"
              style={{ background: "var(--night-rule)" }}
              initial={{ scaleX: 0 }}
              animate={merged ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 2.0 }}
            />
            {[["2022", t("Ny affär", "New business")], ["2023", t("Mikrolån", "Microloan")], ["2024", t("Hållbarhet", "Sustainability")]].map(([y, l], i) => (
              <motion.div key={y} initial={{ opacity: 0 }} animate={merged ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 2.2 + i * 0.15 }}>
                <span className="relative block size-[15px] rounded-full border-2" style={{ borderColor: "var(--signal)", background: "var(--night-2)" }} />
                <div className="mono mt-2 text-xs" style={{ color: "var(--night-muted)" }}>{y}</div>
                <div className="text-sm">{l}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function Intake() {
  const t = useT();
  const checks: [string, string][] = [
    ["Kontrollsiffra på organisationsnummer", "Organisation number check digit"],
    ["Personnummer (enskild firma) flaggas som personuppgift", "Personal ID numbers (sole traders) flagged as personal data"],
    ["Tre telefonkolumner → ett nummer i +46-format", "Three phone columns → one +46 number"],
    ["Dubbletter i filen och mot kampanjen", "Duplicates in the file and against the campaign"],
    ["Spärrlistan kontrolleras innan något skapas", "Do-not-contact list checked before anything is created"],
  ];
  return (
    <Section id="intag" dark>
      <ChapterHeader
        dark
        n="01"
        kicker={t("Intag", "Intake")}
        title={<>{t("Er Caesar-export,", "Your Caesar export,")} <em style={{ color: "var(--signal)" }}>{t("som den är.", "as it is.")}</em></>}
        status={["live"]}
      >
        {t(
          "Ingen omformatering. Plattformen läser Almis rapport direkt, förstår varje kolumn och lägger känsliga uppgifter åt sidan innan något sparas.",
          "No reformatting. The platform reads Almi's report directly, understands every column and sets sensitive data aside before anything is stored.",
        )}
      </ChapterHeader>

      <div className="mt-16 overflow-hidden border-y py-3" aria-hidden>
        <div className="marquee flex w-max gap-6">
          {[...ALL, ...ALL].map(({ c }, i) => (
            <span key={i} className="mono text-sm whitespace-nowrap" style={{ color: "var(--night-muted)" }}>{c}</span>
          ))}
        </div>
      </div>

      <div className="mt-14 grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8">
          <ColumnSorter />
        </div>
        <div className="col-span-12 space-y-6 lg:col-span-4">
          <Consolidation />
          <Reveal>
            <ul className="space-y-3">
              {checks.map(([sv, en], i) => (
                <li key={i} className="flex gap-3 text-[15px]">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0" style={{ color: "#7fd1a8" }} />
                  <span>{t(sv, en)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Fiction dark>{t("Kolumnnamnen är Caesars riktiga — företaget är fiktivt", "Column names are Caesar's real ones — the company is fictional")}</Fiction>
        </div>
      </div>
    </Section>
  );
}
