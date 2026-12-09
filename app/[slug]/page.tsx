import { notFound } from "next/navigation";
import { Landingpage, landingpageMetadata } from "@/components/Landingpage";
import { alleSeiten, seite } from "@/lib/seiten";

/* Landingpages des SEO-Piloten, z. B. /whatsapp-ki-fuer-handwerker/
   (inhalte/seiten/*.json, art „landingpage“). Feste Seiten wie /kontakt/ haben Vorrang. */

export const dynamicParams = false;

export function generateStaticParams() {
  return alleSeiten()
    .filter((s) => s.art === "landingpage")
    .map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const s = seite("landingpage", (await params).slug);
  return s ? landingpageMetadata(s) : {};
}

export default async function PilotLandingpage({ params }: Props) {
  const s = seite("landingpage", (await params).slug);
  if (!s) notFound();
  return <Landingpage s={s} />;
}
