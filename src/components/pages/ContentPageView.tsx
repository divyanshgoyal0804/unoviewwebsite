import { ContactBand } from "@/components/ui";
import { ContentHero } from "./ContentHero";
import type { ContentPage } from "@/content/types";
import { Blocks, planSurfaces, type BlockSurface } from "./Blocks";
import { Related } from "./Related";
import { BreadcrumbJsonLd } from "./JsonLd";

/** Renders any ContentPage: hero, blocks, related capabilities, contextual contact band. */
export function ContentPageView({ page }: { page: ContentPage }) {
  const heroSurface: BlockSurface = page.heroVisual ? "dark" : "haze";
  const surfaces = planSurfaces(page.blocks, heroSurface);
  const last = surfaces.length ? surfaces[surfaces.length - 1] : heroSurface;
  const relatedSurface: BlockSurface = last === "light" ? "haze" : "light";
  return (
    <>
      <BreadcrumbJsonLd path={page.path} />
      <ContentHero title={page.h1} lede={page.lede} path={page.path} visual={page.heroVisual} />
      <Blocks blocks={page.blocks} heroSurface={heroSurface} />
      {page.related?.length ? <Related ids={page.related} surface={relatedSurface} /> : null}
      <ContactBand {...page.next} />
    </>
  );
}

