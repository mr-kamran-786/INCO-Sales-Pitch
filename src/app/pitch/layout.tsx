import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import "./pitch.css";

const serif = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Rätt möte, varje gång — INCO × Almi",
  description: "Förslag: INCO Sales Intelligence för Almi Företagspartners reaktiveringskampanjer.",
  robots: { index: false, follow: false },
};

export default function PitchLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${serif.variable} pitch-root`}>{children}</div>;
}
