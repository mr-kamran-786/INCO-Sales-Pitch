"use client";

import { motion, useReducedMotion } from "motion/react";
import { EASE, Reveal, Section, useT } from "./primitives";

export function Shift() {
  const t = useT();
  const reduce = useReducedMotion();
  const rows: [string, string, string, string][] = [
    ["Ringer i listans ordning.", "Ringer de mest mogna kunderna först.", "Calls in list order.", "Calls the most ready customers first."],
    ["Samma manus till alla.", "Ett samtal som börjar i kundens Almi-historia.", "The same script for everyone.", "A call that starts from the customer's Almi history."],
    ["Bokat möte räknas som klart.", "Accepterat och genomfört möte är målet.", "A booked meeting counts as done.", "An accepted and attended meeting is the goal."],
    ["Insikter försvinner efter samtalet.", "Varje utfall gör nästa prioritering bättre.", "Insights vanish after the call.", "Every outcome improves the next prioritisation."],
  ];
  return (
    <Section id="skiftet">
      <div className="grid grid-cols-12 gap-6">
        <Reveal className="col-span-12 md:col-span-3">
          <div className="eyebrow" style={{ color: "var(--muted)" }}>{t("Skiftet", "The shift")}</div>
        </Reveal>
        <div className="col-span-12 md:col-span-9">
          <ul className="border-t" style={{ borderColor: "var(--ink)" }}>
            {rows.map(([svOld, svNew, enOld, enNew], i) => (
              <li key={i} className="grid grid-cols-1 gap-2 border-b py-7 md:grid-cols-2 md:gap-10">
                <Reveal delay={i * 0.05}>
                  {/* Strike-through drawn as a background line so it always crosses the text's x-height. */}
                  <motion.span
                    className="display text-3xl md:text-4xl"
                    style={{
                      color: "var(--muted)",
                      backgroundImage: "linear-gradient(var(--signal), var(--signal))",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "0 58%",
                      WebkitBoxDecorationBreak: "clone",
                      boxDecorationBreak: "clone",
                    }}
                    initial={reduce ? false : { backgroundSize: "0% 2px" }}
                    whileInView={{ backgroundSize: "100% 2px" }}
                    viewport={{ once: true, margin: "-20% 0px" }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.4 + i * 0.12 }}
                  >
                    {t(svOld, enOld)}
                  </motion.span>
                </Reveal>
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-20% 0px" }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.8 + i * 0.12 }}
                  className="display text-3xl md:text-4xl"
                >
                  {t(svNew, enNew)}
                </motion.div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
