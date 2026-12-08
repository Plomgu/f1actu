import type { Metadata } from "next";

import { SITE_NAME, SITE_URL } from "../lib/seo";

export const metadata: Metadata = {
  title: "Calendrier F1 2027 — Dates des 24 Grands Prix et des sprints",
  description:
    "Calendrier F1 2027 complet : les dates des 24 Grands Prix, de Bahreïn le 14 mars à Abou Dhabi le 12 décembre, les 10 week-ends sprint et le retour du Portugal et de la Turquie.",
  alternates: { canonical: `${SITE_URL}/calendrier` },
  openGraph: {
    title: `Calendrier F1 2027 | ${SITE_NAME}`,
    description: "Les dates des 24 Grands Prix et des 10 sprints de la saison 2027 de Formule 1.",
    url: `${SITE_URL}/calendrier`,
  },
};

export default function CalendrierLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
