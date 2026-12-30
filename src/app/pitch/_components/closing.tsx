"use client";

import { motion, useReducedMotion } from "motion/react";
import { Ban, BookLock, EyeOff, FileSearch, ScrollText, UserCheck } from "lucide-react";
import { ChapterHeader, EASE, Reveal, Section, useT } from "./primitives";

export function Trust() {
  const t = useT();
  const items: { icon: typeof Ban; sv: string; en: string; dSv: string; dEn: string }[] = [
    { icon: EyeOff, sv: "Minsta möjliga data", en: "Minimal data", dSv: "Kreditbelopp, kapitalskuld, personnummer och kön importeras aldrig.", dEn: "Credit amounts, capital debt, personal ID numbers and gender are never imported." },
    { icon: BookLock, sv: "AI ser bara företaget", en: "AI sees only the company", dSv: "Inga namn, nummer eller samtalsanteckningar skickas till AI utan Almis skriftliga godkännande.", dEn: "No names, numbers or call notes go to AI without Almi's written approval." },
    { icon: Ban, sv: "Spärr gäller direkt", en: "Blocks apply instantly", dSv: "Ett nej registreras i samtalet och stoppar företaget i alla listor och exporter.", dEn: "A no is registered on the call and stops the company in every list and export." },
    { icon: FileSearch, sv: "Källa bakom varje påstående", en: "A source behind every claim", dSv: "Overifierad information visas som hypotes och påverkar aldrig prioriteringen.", dEn: "Unverified information is shown as a hypothesis and never affects prioritisation." },
    { icon: UserCheck, sv: "Människan bestämmer", en: "Humans decide", dSv: "Agenten leder samtalet. Inga automatiska samtal eller bokningar.", dEn: "The agent leads the call. No automated calls or bookings." },
    { icon: ScrollText, sv: "Allt loggas", en: "Everything logged", dSv: "Vem gjorde vad, när och varför — med gallring enligt Almis regler.", dEn: "Who did what, when and why — with retention per Almi's rules." },
  ];
  return (
    <Section id="fortroende" dark>
      <ChapterHeader
        dark
        n="09"
        kicker={t("Förtroende", "Trust")}
        title={<>{t("Byggt för en statlig aktör.", "Built for a state-owned partner.")} <em style={{ color: "var(--signal)" }}>{t("Från första raden.", "From the first line.")}</em></>}
        status={["live"]}
      />
      <div className="mt-16 grid grid-cols-1 border-t border-l md:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <Reveal key={it.sv} delay={i * 0.06} className="border-r border-b p-8">
              <Icon className="size-5" style={{ color: "var(--signal)" }} />
              <h3 className="display mt-6 text-3xl">{t(it.sv, it.en)}</h3>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: "var(--night-muted)" }}>{t(it.dSv, it.dEn)}</p>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Plan() {
  const t = useT();
  const reduce = useReducedMotion();
  const steps: { w: string; sv: string; en: string; dSv: string; dEn: string }[] = [
    { w: t("Vecka 0", "Week 0"), sv: "Uppstart", en: "Kick-off", dSv: "Personuppgiftsavtal, kampanjregler och vad ett accepterat möte är.", dEn: "Data processing agreement, campaign rules and what an accepted meeting means." },
    { w: t("Vecka 1–2", "Weeks 1–2"), sv: "Import & kalibrering", en: "Import & calibration", dSv: "Er Caesar-export läses in. Vikter och checklista sätts tillsammans.", dEn: "Your Caesar export is loaded. Weights and checklist are set together." },
    { w: t("Vecka 3–8", "Weeks 3–8"), sv: "Pilot med kontrollgrupp", en: "Pilot with control group", dSv: "En kampanj i Göteborgsregionen. Veckovis rapport till Almi.", dEn: "One campaign in the Gothenburg region. Weekly report to Almi." },
    { w: t("Vecka 9", "Week 9"), sv: "Beslut", en: "Decision", dSv: "Effekt med osäkerhetsintervall, kostnad per accepterat möte, nästa steg.", dEn: "Effect with confidence intervals, cost per accepted meeting, next steps." },
  ];
  const asks: [string, string][] = [
    ["En avidentifierad Caesar-export", "A de-identified Caesar export"],
    ["Almis definition av ett kvalificerat möte", "Almi's definition of a qualified meeting"],
    ["Godkänd formulering om Almis tjänster", "Approved wording for Almi's services"],
    ["Kontaktperson för veckovis avstämning", "A contact for weekly check-ins"],
  ];
  return (
    <Section id="pilot">
      <ChapterHeader
        n="10"
        kicker={t("Pilot", "Pilot")}
        title={<>{t("Nio veckor till", "Nine weeks to")} <em style={{ color: "var(--signal)" }}>{t("ett mätbart svar.", "a measurable answer.")}</em></>}
      />
      <div className="relative mt-16">
        <div className="absolute top-[7px] left-0 h-px w-full" style={{ background: "var(--rule)" }} />
        <motion.div
          className="absolute top-[7px] left-0 h-[2px] w-full origin-left"
          style={{ background: "var(--ink)" }}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 1.8, ease: EASE }}
        />
        <ol className="relative grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.sv} delay={0.3 + i * 0.2}>
              <span className="block size-[15px] rounded-full border-2" style={{ borderColor: i === 3 ? "var(--signal)" : "var(--ink)", background: i === 3 ? "var(--signal)" : "var(--paper)" }} />
              <div className="mono mt-5 text-xs" style={{ color: "var(--muted)" }}>{s.w}</div>
              <div className="display mt-1 text-3xl">{t(s.sv, s.en)}</div>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>{t(s.dSv, s.dEn)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
      <Reveal className="marks mt-20 grid grid-cols-12 gap-6 border p-8">
        <div className="col-span-12 md:col-span-4">
          <div className="eyebrow" style={{ color: "var(--signal)" }}>{t("Det vi behöver från Almi", "What we need from Almi")}</div>
        </div>
        <ul className="col-span-12 grid grid-cols-1 gap-x-8 gap-y-3 md:col-span-8 md:grid-cols-2">
          {asks.map(([sv, en], i) => (
            <li key={sv} className="flex gap-3 text-lg">
              <span className="mono pt-1 text-xs" style={{ color: "var(--muted)" }}>{String(i + 1).padStart(2, "0")}</span>
              {t(sv, en)}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

export function Closing() {
  const t = useT();
  return (
    <section id="slut" data-chapter className="night grain relative">
      <div className="gridlines-night pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex min-h-[90vh] w-full max-w-[1320px] flex-col justify-between px-5 py-28 md:px-10">
        <Reveal>
          <div className="eyebrow" style={{ color: "var(--night-muted)" }}>INCO Advisory × Almi Företagspartner Väst</div>
        </Reveal>
        <h2 className="display text-[clamp(3.4rem,9vw,9.5rem)]">
          <Reveal as="span" className="block">{t("Fler rätt möten.", "More right meetings.")}</Reveal>
          <Reveal as="span" delay={0.15} className="block italic" >
            <span style={{ color: "var(--signal)" }}>{t("Inte fler samtal.", "Not more calls.")}</span>
          </Reveal>
        </h2>
        <div className="grid grid-cols-12 gap-6 border-t pt-8">
          <div className="col-span-12 text-lg md:col-span-6">
            {t("Tack. Låt oss välja kampanjen för piloten tillsammans.", "Thank you. Let's choose the pilot campaign together.")}
          </div>
          <div className="col-span-12 text-sm md:col-span-6 md:text-right" style={{ color: "var(--night-muted)" }}>
            {t(
              "Alla företag, personer och siffror på denna sida är fiktiva illustrationer. Kolumnnamnen kommer från Almis Caesar-rapport.",
              "All companies, people and figures on this page are fictional illustrations. Column names come from Almi's Caesar report.",
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
