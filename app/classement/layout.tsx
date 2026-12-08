import type { Metadata } from "next";

import { SITE_NAME, SITE_URL } from "../lib/seo";

export const metadata: Metadata = {
  title: "Classement F1 2026 — Classement final pilotes et constructeurs",
  description:
    "Classement final F1 2026 : Kimi Antonelli champion avec 442 points, Mercedes titrée chez les constructeurs. Points, écarts, victoires, podiums et pole positions de chaque pilote et écurie.",
  alternates: { canonical: `${SITE_URL}/classement` },
  openGraph: {
    title: `Classement F1 2026 | ${SITE_NAME}`,
    description: "Classement final pilotes et constructeurs du championnat du monde de F1 2026.",
    url: `${SITE_URL}/classement`,
  },
};

export default function ClassementLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
