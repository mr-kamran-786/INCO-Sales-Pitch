"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

/* ---------------------------------------------------------------- language */

export type Lang = "sv" | "en";
const LangCtx = createContext<Lang>("sv");
export const LangProvider = LangCtx.Provider;

/** t("svenska", "english") — copy lives next to the visual it belongs to. */
export function useT() {
  const lang = useContext(LangCtx);
  return (sv: string, en: string) => (lang === "sv" ? sv : en);
}
export function useLang() {
  return useContext(LangCtx);
}

/* ---------------------------------------------------------------- motion */

export const EASE = [0.2, 0.7, 0.1, 1] as const;

export function Reveal({
  children, delay = 0, y = 24, className, as = "div",
}: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "span" | "p" }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Counts up to `to` the first time it scrolls into view. */
export function Counter({ to, duration = 1.6, decimals = 0, suffix = "", className }: {
  to: number; duration?: number; decimals?: number; suffix?: string; className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration, ease: EASE, onUpdate: setValue });
    return () => c.stop();
  }, [inView, to, duration, reduce]);
  return (
    <span ref={ref} className={className}>
      {(reduce ? to : value).toLocaleString("sv-SE", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** Types `text` once when in view (or when `start` turns true). */
export function Typewriter({ text, start = true, speed = 22, className, onDone }: {
  text: string; start?: boolean; speed?: number; className?: string; onDone?: () => void;
}) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);
  useEffect(() => {
    if (!start) return;
    if (reduce) {
      done.current?.();
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) {
        window.clearInterval(id);
        done.current?.();
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [text, start, speed, reduce]);
  return (
    <span className={className}>
      {text.slice(0, start ? (reduce ? text.length : n) : 0)}
      {start && !reduce && n < text.length && <span className="caret" aria-hidden />}
    </span>
  );
}

/* ---------------------------------------------------------------- labels */

export type Status = "live" | "pilot" | "planned";

export function StatusChip({ status, dark = false }: { status: Status; dark?: boolean }) {
  const t = useT();
  const label = { live: t("I drift", "Live"), pilot: t("I pilot", "In pilot"), planned: t("Planerad", "Planned") }[status];
  const dot = { live: "var(--pine)", pilot: "var(--amber)", planned: "transparent" }[status];
  return (
    <span
      className="eyebrow inline-flex items-center gap-2 rounded-full border px-2.5 py-1"
      style={{ borderColor: dark ? "var(--night-rule)" : "var(--rule)", color: dark ? "var(--night-muted)" : "var(--muted)" }}
    >
      <span
        className="size-1.5 rounded-full"
        style={{ background: dot, border: status === "planned" ? "1px solid currentColor" : undefined }}
      />
      {label}
    </span>
  );
}

export function ChapterHeader({ n, kicker, title, children, status, dark = false }: {
  n: string; kicker: string; title: ReactNode; children?: ReactNode; status?: Status[]; dark?: boolean;
}) {
  return (
    <header className="grid grid-cols-12 gap-x-6 gap-y-6">
      <Reveal className="col-span-12 flex items-center gap-4 md:col-span-3">
        <span className="mono text-sm" style={{ color: "var(--signal)" }}>{n}</span>
        <span className="h-px flex-1" style={{ background: dark ? "var(--night-rule)" : "var(--rule)" }} />
        <span className="eyebrow" style={{ color: dark ? "var(--night-muted)" : "var(--muted)" }}>{kicker}</span>
      </Reveal>
      <div className="col-span-12 md:col-span-9">
        <Reveal>
          <h2 className="display text-[clamp(2.6rem,5.6vw,5.4rem)]">{title}</h2>
        </Reveal>
        {children && (
          <Reveal delay={0.1}>
            <div className="mt-6 max-w-2xl text-lg leading-relaxed" style={{ color: dark ? "var(--night-muted)" : "var(--muted)" }}>
              {children}
            </div>
          </Reveal>
        )}
        {status && (
          <Reveal delay={0.15} className="mt-6 flex flex-wrap gap-2">
            {status.map((s, i) => <StatusChip key={i} status={s} dark={dark} />)}
          </Reveal>
        )}
      </div>
    </header>
  );
}

export function Section({ id, children, dark = false, className = "" }: {
  id: string; children: ReactNode; dark?: boolean; className?: string;
}) {
  return (
    <section id={id} data-chapter className={`relative scroll-mt-0 ${dark ? "night" : ""} ${className}`}>
      <div className="mx-auto w-full max-w-[1320px] px-5 py-28 md:px-10 md:py-36">{children}</div>
    </section>
  );
}

/** Fictional-data footnote used under every illustrative visual. */
export function Fiction({ dark = false, children }: { dark?: boolean; children?: ReactNode }) {
  const t = useT();
  return (
    <p className="eyebrow mt-4" style={{ color: dark ? "var(--night-muted)" : "var(--muted)" }}>
      {children ?? t("Fiktiva företag och siffror — illustration", "Fictional companies and figures — illustration")}
    </p>
  );
}
