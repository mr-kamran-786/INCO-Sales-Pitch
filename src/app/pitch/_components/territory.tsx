"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChapterHeader, EASE, Fiction, Section, useT } from "./primitives";

// Stylised tile map — positions approximate geography (col, row). Figures are fictional.
const TILES: { name: string; c: number; r: number; w?: number; list: number; ready: number; topSv: string; topEn: string }[] = [
  { name: "Tjörn", c: 1, r: 0, list: 14, ready: 3, topSv: "Besöksnäring", topEn: "Hospitality" },
  { name: "Stenungsund", c: 2, r: 0, list: 26, ready: 7, topSv: "Tillverkning", topEn: "Manufacturing" },
  { name: "Kungälv", c: 2, r: 1, list: 31, ready: 9, topSv: "Bygg", topEn: "Construction" },
  { name: "Ale", c: 3, r: 1, list: 17, ready: 4, topSv: "Handel", topEn: "Retail" },
  { name: "Alingsås", c: 5, r: 1, list: 33, ready: 8, topSv: "Tillverkning", topEn: "Manufacturing" },
  { name: "Öckerö", c: 0, r: 2, list: 12, ready: 2, topSv: "Marint", topEn: "Marine" },
  { name: "Göteborg", c: 1, r: 2, w: 2, list: 412, ready: 96, topSv: "Konsult & tech", topEn: "Consulting & tech" },
  { name: "Partille", c: 3, r: 2, list: 24, ready: 6, topSv: "Handel", topEn: "Retail" },
  { name: "Lerum", c: 4, r: 2, list: 28, ready: 8, topSv: "Bygg", topEn: "Construction" },
  { name: "Mölndal", c: 2, r: 3, list: 49, ready: 14, topSv: "Tillverkning", topEn: "Manufacturing" },
  { name: "Härryda", c: 3, r: 3, list: 36, ready: 10, topSv: "Logistik", topEn: "Logistics" },
];

export function Territory() {
  const t = useT();
  const reduce = useReducedMotion();
  const [active, setActive] = useState("Göteborg");
  const a = TILES.find((x) => x.name === active)!;
  return (
    <Section id="karta" className="bg-[var(--paper-2)]">
      <ChapterHeader
        n="08"
        kicker={t("Territorium", "Territory")}
        title={<>{t("Var finns de som är", "Where are the customers who are")} <em style={{ color: "var(--signal)" }}>{t("redo nu?", "ready now?")}</em></>}
        status={["planned"]}
      >
        {t(
          "Göteborg med kranskommuner, sett genom Almis lista: hur många tidigare kunder som finns, hur många som visar färska signaler och vilka branscher som rör sig.",
          "Gothenburg and surrounding municipalities through Almi's list: how many former customers there are, how many show fresh signals and which industries are moving.",
        )}
      </ChapterHeader>

      <div className="mt-16 grid grid-cols-12 items-start gap-6">
        <div className="col-span-12 lg:col-span-8">
          <div className="grid grid-cols-6 gap-2" style={{ gridTemplateRows: "repeat(4, minmax(92px, auto))" }}>
            {TILES.map((tile, i) => {
              const heat = tile.ready / tile.list;
              const on = tile.name === active;
              return (
                <motion.button
                  type="button"
                  key={tile.name}
                  onMouseEnter={() => setActive(tile.name)}
                  onFocus={() => setActive(tile.name)}
                  onClick={() => setActive(tile.name)}
                  aria-pressed={on}
                  className="relative overflow-hidden border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    gridColumn: `${tile.c + 1} / span ${tile.w ?? 1}`,
                    gridRow: tile.r + 1,
                    borderColor: on ? "var(--ink)" : "var(--rule)",
                    background: "var(--paper)",
                  }}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
                >
                  {/* Tint scales with the share of customers showing fresh signals. */}
                  <motion.span
                    aria-hidden
                    className="absolute inset-0"
                    style={{ background: "var(--signal)" }}
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: Math.min(0.55, heat * 1.9) }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: EASE, delay: 0.4 + i * 0.05 }}
                  />
                  <motion.span
                    aria-hidden
                    className="absolute bottom-0 left-0 h-[3px] origin-left"
                    style={{ background: "var(--ink)", width: `${Math.round(heat * 100)}%` }}
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: EASE, delay: 0.8 + i * 0.05 }}
                  />
                  <span className="relative block text-sm font-medium">{tile.name}</span>
                  <span className="mono relative mt-1 block text-xs" style={{ color: "var(--ink-2)" }}>
                    {tile.ready} / {tile.list}
                  </span>
                </motion.button>
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-3 text-xs" style={{ color: "var(--muted)" }}>
            <span>{t("Andel redo nu", "Share ready now")}</span>
            <span className="h-2 w-32" style={{ background: "linear-gradient(to right, rgb(255 77 23 / 0.08), rgb(255 77 23 / 0.55))" }} />
            <span className="mono">{t("redo / i listan", "ready / in list")}</span>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <motion.div key={a.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="marks border bg-[var(--paper)] p-6" style={{ borderColor: "var(--ink)" }}>
            <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Kommun", "Municipality")}</div>
            <div className="display mt-1 text-5xl">{a.name}</div>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t pt-5">
              <div>
                <dt className="eyebrow" style={{ color: "var(--muted)" }}>{t("I listan", "In list")}</dt>
                <dd className="display text-4xl">{a.list}</dd>
              </div>
              <div>
                <dt className="eyebrow" style={{ color: "var(--muted)" }}>{t("Redo nu", "Ready now")}</dt>
                <dd className="display text-4xl" style={{ color: "var(--signal)" }}>{a.ready}</dd>
              </div>
              <div className="col-span-2">
                <dt className="eyebrow" style={{ color: "var(--muted)" }}>{t("Mest rörelse", "Most movement")}</dt>
                <dd className="mt-1 text-lg">{t(a.topSv, a.topEn)}</dd>
              </div>
            </dl>
          </motion.div>
          <Fiction />
        </div>
      </div>
    </Section>
  );
}
