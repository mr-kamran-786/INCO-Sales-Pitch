"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

export function AccessForm() {
  const params = useSearchParams();
  const error = params.get("error") === "1";
  const nextRaw = params.get("next") ?? "/pitch";
  const next = nextRaw.startsWith("/pitch") && !nextRaw.startsWith("//") ? nextRaw : "/pitch";
  const [busy, setBusy] = useState(false);

  return (
    <main className="grain relative grid min-h-screen place-items-center px-5">
      <div className="gridlines pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <form
        method="post"
        action="/pitch/access/verify"
        onSubmit={() => setBusy(true)}
        className="marks relative w-full max-w-md border bg-[var(--paper)] p-8 md:p-10"
        style={{ borderColor: "var(--ink)" }}
      >
        <div className="eyebrow" style={{ color: "var(--muted)" }}>INCO Advisory · Sales Intelligence</div>
        <h1 className="display mt-6 text-5xl">
          Förslag till <em style={{ color: "var(--signal)" }}>Almi.</em>
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>
          Ange åtkomstkoden du fått från INCO.
          <br />
          <span className="text-sm">Enter the access code you received from INCO.</span>
        </p>
        <input type="hidden" name="next" value={next} />
        <label htmlFor="code" className="eyebrow mt-8 block" style={{ color: "var(--muted)" }}>
          Åtkomstkod · Access code
        </label>
        <input
          id="code"
          name="code"
          required
          autoFocus
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={100}
          aria-invalid={error}
          aria-describedby={error ? "code-error" : undefined}
          className="mono mt-2 w-full border-b-2 bg-transparent py-2 text-2xl tracking-[0.2em] uppercase outline-none focus:border-[var(--signal)]"
          style={{ borderColor: error ? "var(--signal)" : "var(--ink)" }}
        />
        {error && (
          <p id="code-error" role="alert" className="mt-3 text-sm" style={{ color: "var(--signal)" }}>
            Fel kod — försök igen. · Wrong code — try again.
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="mt-8 inline-flex w-full items-center justify-center gap-2 py-3.5 text-sm font-medium text-white transition-opacity disabled:opacity-60"
          style={{ background: "var(--ink)" }}
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : null}
          Öppna presentationen <ArrowRight className="size-4" />
        </button>
      </form>
    </main>
  );
}
