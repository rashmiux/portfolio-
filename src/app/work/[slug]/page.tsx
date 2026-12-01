import { notFound } from "next/navigation";
import ComingSoon from "@/components/ComingSoon";
import { work } from "@/data/site";

export function generateStaticParams() {
  return work.filter((w) => !w.href).map((w) => ({ slug: w.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = work.find((w) => w.slug === slug && !w.href);
  if (!study) notFound();
  return <ComingSoon title={study.title} />;
}
