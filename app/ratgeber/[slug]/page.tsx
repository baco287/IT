import { notFound } from "next/navigation";
import { Landingpage, landingpageMetadata } from "@/components/Landingpage";
import RatgeberBereich, { bereichMetadata } from "@/components/RatgeberBereich";
import { alleSeiten, bereiche, hatBereichsseite, istKategorie, seite } from "@/lib/seiten";

/* Ratgeber-Beiträge, z. B. /ratgeber/was-ist-ein-ki-agent/ (inhalte/seiten/*.json, art „ratgeber“),
   und die Bereiche mit genug Beiträgen, z. B. /ratgeber/kuenstliche-intelligenz/ */

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...bereiche().filter(hatBereichsseite),
    ...alleSeiten().filter((s) => s.art === "ratgeber").map((s) => s.slug),
  ].map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const alsBereich = (slug: string) => (istKategorie(slug) && hatBereichsseite(slug) ? slug : null);

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const bereich = alsBereich(slug);
  if (bereich) return bereichMetadata(bereich);
  const s = seite("ratgeber", slug);
  return s ? landingpageMetadata(s) : {};
}

export default async function RatgeberBeitrag({ params }: Props) {
  const { slug } = await params;
  const bereich = alsBereich(slug);
  if (bereich) return <RatgeberBereich k={bereich} />;
  const s = seite("ratgeber", slug);
  if (!s) notFound();
  return <Landingpage s={s} />;
}
