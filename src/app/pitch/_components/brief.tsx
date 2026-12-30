"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ChapterHeader, EASE, Fiction, Reveal, Section, useT } from "./primitives";

export function Brief() {
  const t = useT();
  const reduce = useReducedMotion();
  const blocks: { hSv: string; hEn: string; body: React.ReactNode }[] = [
    {
      hSv: "Relationen med Almi", hEn: "Relationship with Almi",
      body: t(
        "Utvecklingsdialog Starta (2022), Mikrolån (2023), Hållbarhetsdialog (2024). Tidigare rådgivare: Karin Wästberg.",
        "Development dialogue (2022), Microloan (2023), Sustainability dialogue (2024). Previous advisor: Karin Wästberg.",
      ),
    },
    {
      hSv: "Vad kunden berättade", hEn: "What the customer said",
      body: t(
        "Ordervolymen har ökat sedan i somras. Tre snickare rekryteras och en ny verkstad planeras i Hisingen under 2027. Vill förstå hur expansionen kan finansieras och organiseras.",
        "Order volume up since the summer. Hiring three carpenters, planning a new workshop on Hisingen in 2027. Wants to understand how to finance and organise the expansion.",
      ),
    },
    {
      hSv: "Möjliga samtalsämnen (hypotes)", hEn: "Possible topics (hypothesis)",
      body: t("Utveckla befintlig affär · Finansiering för tillväxt · Organisation och ledarskap vid rekrytering", "Develop existing business · Growth financing · Organisation and leadership while hiring"),
    },
    {
      hSv: "Förberedda frågor", hEn: "Prepared questions",
      body: (
        <ol className="list-decimal space-y-1 pl-5">
          <li>{t("Vilken kapacitet behövs i den nya verkstaden — och när?", "What capacity does the new workshop need — and when?")}</li>
          <li>{t("Hur ser ni på att organisera teamet när ni växer?", "How do you plan to organise the team as you grow?")}</li>
          <li>{t("Vilka alternativ har ni redan diskuterat med banken?", "Which options have you already discussed with your bank?")}</li>
        </ol>
      ),
    },
  ];

  return (
    <Section id="radgivare">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-5">
          <ChapterHeader
            n="05"
            kicker={t("Överlämning", "Handover")}
            title={<>{t("Rådgivaren kommer", "The advisor arrives")} <em style={{ color: "var(--signal)" }}>{t("förberedd.", "prepared.")}</em></>}
            status={["planned"]}
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              {t(
                "Efter bokningen skapas en rådgivarbrief: kundens resa med Almi, vad som sades i samtalet och förberedda frågor — med källor. Mötet börjar på minut ett, inte med en presentationsrunda.",
                "After booking, an advisor brief is created: the customer's Almi journey, what was said on the call and prepared questions — with sources. The meeting starts at minute one, not with introductions.",
              )}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t pt-6">
              <div>
                <dt className="eyebrow" style={{ color: "var(--muted)" }}>{t("Levereras", "Delivered")}</dt>
                <dd className="display mt-1 text-3xl">{t("24 h före", "24 h before")}</dd>
              </div>
              <div>
                <dt className="eyebrow" style={{ color: "var(--muted)" }}>{t("Routas till", "Routed to")}</dt>
                <dd className="display mt-1 text-3xl">{t("Känd rådgivare", "Known advisor")}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <motion.article
            initial={reduce ? false : { opacity: 0, rotate: 1.5, y: 40 }}
            whileInView={{ opacity: 1, rotate: 0, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.1, ease: EASE }}
            className="relative bg-white p-8 shadow-[0_50px_90px_-50px_rgb(16_18_22/0.45)] md:p-12"
            aria-label={t("Exempel på rådgivarbrief", "Example advisor brief")}
          >
            <header className="flex items-start justify-between gap-6 border-b pb-6" style={{ borderColor: "var(--ink)" }}>
              <div>
                <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Rådgivarbrief", "Advisor brief")} · {t("Möte tors 10 dec 10.00", "Meeting Thu 10 Dec 10:00")}</div>
                <h3 className="display mt-2 text-4xl">Brattholm Snickeri AB</h3>
                <div className="mono mt-1 text-xs" style={{ color: "var(--muted)" }}>KundID 418203 · Göteborg · {t("Bygg · 5–9 anställda", "Construction · 5–9 staff")}</div>
              </div>
              <div className="text-right">
                <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Bokad av", "Booked by")}</div>
                <div className="text-sm">Sara · INCO</div>
              </div>
            </header>
            <div className="mt-6 space-y-6">
              {blocks.map((b, i) => (
                <motion.section
                  key={b.hSv}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.5 + i * 0.25 }}
                  className="grid grid-cols-12 gap-4"
                >
                  <h4 className="eyebrow col-span-12 pt-1 md:col-span-4" style={{ color: "var(--signal)" }}>{t(b.hSv, b.hEn)}</h4>
                  <div className="col-span-12 text-[15px] leading-relaxed md:col-span-8">{b.body}</div>
                </motion.section>
              ))}
            </div>
            <footer className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 text-xs" style={{ color: "var(--muted)" }}>
              <span className="eyebrow">{t("Källor", "Sources")}</span>
              <span className="inline-flex items-center gap-1">Platsbanken, 19 okt <ArrowUpRight className="size-3" /></span>
              <span className="inline-flex items-center gap-1">{t("Kommunens anslagstavla, 2 nov", "Municipal notice, 2 Nov")} <ArrowUpRight className="size-3" /></span>
              <span className="inline-flex items-center gap-1">{t("Samtalsanteckning, INCO", "Call note, INCO")}</span>
            </footer>
          </motion.article>
          <Fiction />
        </div>
      </div>
    </Section>
  );
}
