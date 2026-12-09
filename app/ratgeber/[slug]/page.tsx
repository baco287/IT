import { notFound } from "next/navigation";
import { Landingpage, landingpageMetadata } from "@/components/Landingpage";
import { alleSeiten, seite } from "@/lib/seiten";

/* Ratgeber-Beiträge, z. B. /ratgeber/was-ist-ein-ki-agent/ (inhalte/seiten/*.json, art „ratgeber“) */

export const dynamicParams = false;

export function generateStaticParams() {
  return alleSeiten()
    .filter((s) => s.art === "ratgeber")
    .map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const s = seite("ratgeber", (await params).slug);
  return s ? landingpageMetadata(s) : {};
}

export default async function RatgeberBeitrag({ params }: Props) {
  const s = seite("ratgeber", (await params).slug);
  if (!s) notFound();
  return <Landingpage s={s} />;
}
