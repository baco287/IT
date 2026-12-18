import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BranchePage from "@/components/BranchePage";
import { BRANCHEN, brancheBySlug } from "@/lib/branchen";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => BRANCHEN.map((b) => ({ slug: b.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = brancheBySlug((await params).slug);
  return b ? pageMeta({ title: b.metaTitle, description: b.metaDescription, path: `/branchen/${b.slug}/` }) : {};
}

export default async function Page({ params }: Props) {
  const b = brancheBySlug((await params).slug);
  if (!b) notFound();
  return <BranchePage b={b} />;
}
