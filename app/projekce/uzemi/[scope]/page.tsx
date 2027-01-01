import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectionScopes, type ProjectionScope } from "../../../data/projections";
import { ProjectionDirectory } from "../../ProjectionDirectory";
import { pageMetadata } from "../../../lib/pageMetadata";

type ScopePageProps = { params: Promise<{ scope: string }> };

// Titulek a popis pro vyhledávače. Na stránce se nezobrazují, území tam nese štítek „Projekce / Území“.
const scopeMetadata: Record<ProjectionScope, { title: string; description: string }> = {
  svet: {
    title: "Projekce klimatu pro celý svět",
    description: "Projekce pro celou planetu, například globální teplota, srážky, vysychání půdy, hladina moře a ledové příkrovy. S odkazy na měření a data.",
  },
  regiony: {
    title: "Projekce klimatu pro regiony světa",
    description: "Projekce pro Evropu, střední Evropu, Arktidu a rovníkový Pacifik, například oteplení Evropy, délka vln veder a arktický mořský led v září.",
  },
  cesko: {
    title: "Projekce klimatu pro Česko",
    description: "Projekce s výsledkem nebo oddílem pro Česko: sněhová sezona v horách, letní průtok řek, oteplení, srážky, sucho a český díl uhlíkového rozpočtu.",
  },
};

export function generateStaticParams() {
  return projectionScopes.map(({ slug }) => ({ scope: slug }));
}

async function selectedScope({ params }: ScopePageProps) {
  const { scope } = await params;
  return projectionScopes.find(({ slug }) => slug === scope) ?? notFound();
}

export async function generateMetadata(props: ScopePageProps): Promise<Metadata> {
  const { slug } = await selectedScope(props);
  return pageMetadata({ ...scopeMetadata[slug], path: `/projekce/uzemi/${slug}/` });
}

export default async function ProjectionScopePage(props: ScopePageProps) {
  const { slug } = await selectedScope(props);
  return <ProjectionDirectory scope={slug} />;
}
