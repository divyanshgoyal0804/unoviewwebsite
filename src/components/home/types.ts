import type { LinkRef, SceneId, VisualRef } from "@/content/types";

/** Content shape the homepage renders. src/content/home.ts should export `home: HomeContent`. */
export interface HomeContent {
  hero: {
    /** Rendered as the page h1 */
    headline: string;
    text: string;
    primary: LinkRef;
    secondary: LinkRef;
    /** Accessible name of the panorama group */
    panoramaLabel: string;
    /** Exactly three views, in this left to right order: showroom, loading-dock, store-entrance */
    views: [HeroView, HeroView, HeroView];
  };
  /** The operational problem, as editorial text */
  problem: {
    /** The large typographic statement (one or two sentences) */
    statement: string;
    link: LinkRef;
    /** 2 to 3 short paragraphs */
    body: string[];
  };
  /** Selected capabilities as asymmetric spreads (3 recommended) */
  shift: {
    title: string;
    intro?: string;
    items: {
      id: string;
      title: string;
      body: string;
      visual: VisualRef;
      link?: LinkRef;
    }[];
  };
  /** How sites connect, with the architecture diagram */
  connect: {
    title: string;
    body: string[];
    visual: VisualRef;
    link?: LinkRef;
    /** Three short terms with a sentence each, shown under the diagram */
    points: { term: string; detail: string }[];
  };
  /** Industry examples, one index row each (4 recommended) */
  industries: {
    title: string;
    intro?: string;
    items: { name: string; summary: string; href: string; scene: SceneId; alt: string }[];
  };
  /** Closing contact band */
  closing: { title: string; body: string; primary: LinkRef; secondary?: LinkRef };
}

export interface HeroView {
  scene: "showroom" | "loading-dock" | "store-entrance";
  alt: string;
  /** Small caption, for example "Showroom, Pune" */
  caption: string;
}
