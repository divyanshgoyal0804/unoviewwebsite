/** Shared content schema. Owned by the parent; ask before changing. */

/** Photographic-style renders, served from /public/images/<id>.* */
export type SceneId =
  | "showroom"
  | "loading-dock"
  | "store-entrance"
  | "service-bay"
  | "night-gate"
  | "stockroom";

/** Explanatory illustrations (React/SVG components in components/visuals). */
export type DiagramId =
  | "architecture" // cameras and recorders, site edge component, network, central application, browser
  | "site-tree" // organisation of sites, recorders, cameras
  | "live-grid" // a multi-camera wall built from the scenes
  | "zone-rule" // a zone and a line drawn over a scene
  | "alert-record" // one alert with its snapshot and context
  | "playback-timeline" // recorded segments and gaps on a timeline
  | "health-states" // device and site status states
  | "access-map"; // roles and camera permissions

export type VisualRef =
  | { kind: "scene"; id: SceneId; alt: string; caption?: string }
  | { kind: "diagram"; id: DiagramId; caption?: string };

export interface LinkRef {
  label: string;
  href: string;
}

export interface Capability {
  /** Stable kebab-case id, also used as the anchor on /features */
  id: string;
  /** Id in docs/internal/evidence-matrix.md. Never rendered. */
  evidence: string;
  name: string;
  /** What the operator can do */
  does: string;
  /** Why that matters */
  matters: string;
  /** Practical conditions, stated plainly */
  condition?: string;
  /** Detail page, when there is one */
  href?: string;
}

export interface FeatureGroup {
  id: string;
  title: string;
  intro: string;
  /** Major groups get an editorial spread; the rest are compact rows */
  visual?: VisualRef;
  href?: string;
  capabilities: Capability[];
}

export type Block =
  | { type: "spread"; id?: string; title: string; body: string[]; visual: VisualRef; link?: LinkRef }
  | { type: "prose"; id?: string; title?: string; body: string[]; list?: string[] }
  | { type: "rows"; id?: string; title: string; intro?: string; rows: { term: string; detail: string }[] }
  | { type: "steps"; id?: string; title: string; intro?: string; steps: { title: string; body: string }[] }
  | { type: "visual"; id?: string; title?: string; body?: string; visual: VisualRef }
  /** A concrete example, always presented as an example */
  | { type: "scenario"; id?: string; title: string; body: string[]; visual?: VisualRef }
  /** Operating limits and prerequisites */
  | { type: "limits"; id?: string; title: string; items: string[] };

export interface PageMeta {
  /** <title>, without the brand suffix */
  title: string;
  description: string;
}

export interface ContentPage {
  path: string;
  meta: PageMeta;
  h1: string;
  lede: string;
  heroVisual?: VisualRef;
  blocks: Block[];
  /** Capability ids */
  related?: string[];
  /** Contextual closing step */
  next: { title: string; body: string; primary: LinkRef; secondary?: LinkRef };
}

export interface IndustryPage {
  path: string;
  name: string;
  meta: PageMeta;
  h1: string;
  lede: string;
  hero: VisualRef;
  /** Summary used on /industries and the homepage */
  summary: string;
  /** Questions this environment needs answered */
  questions: string[];
  /** Exactly three situations across one operating day. Examples, never case studies. */
  day: {
    time: string;
    title: string;
    situation: string;
    response: string;
    capabilities: string[];
    visual?: VisualRef;
  }[];
  consider: { title: string; body: string }[];
  next: ContentPage["next"];
}

export interface FaqGroup {
  id: string;
  title: string;
  items: { id: string; q: string; a: string[]; links?: LinkRef[] }[];
}

export interface LegalPage {
  path: string;
  meta: PageMeta;
  h1: string;
  lede: string;
  sections: { id: string; title: string; body: string[]; list?: string[] }[];
}
