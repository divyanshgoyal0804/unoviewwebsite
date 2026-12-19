import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industryPages } from "@/content/industries";
import { IndustryPageView } from "@/components/pages/IndustryPageView";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

const slugOf = (path: string) => path.split("/").pop() as string;

export function generateStaticParams() {
  return industryPages.map((p) => ({ slug: slugOf(p.path) }));
}

type Props = { params: Promise<{ slug: string }> };

async function find(params: Props["params"]) {
  const { slug } = await params;
  return industryPages.find((p) => slugOf(p.path) === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await find(params);
  return page ? pageMetadata({ ...page.meta, path: page.path }) : {};
}

export default async function Page({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  return <IndustryPageView page={page} />;
}
