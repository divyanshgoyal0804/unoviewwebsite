/**
 * The live route manifest. Navigation, footer, breadcrumbs, /sitemap,
 * /sitemap.xml and the link crawler all read from here.
 */
export type RouteGroup = "platform" | "features" | "industries" | "company" | "legal";

export interface Route {
  path: string;
  /** Short label for navigation, footer and breadcrumbs */
  label: string;
  /** One line used in the menu and on /sitemap */
  summary: string;
  group: RouteGroup;
  parent?: string;
}

export const routes: Route[] = [
  { path: "/", label: "Home", summary: "Video management software for multi-site CCTV.", group: "platform" },
  { path: "/platform", label: "Platform", summary: "How security teams monitor cameras across branches.", group: "platform", parent: "/" },
  { path: "/platform/how-it-works", label: "How it works", summary: "What sits at the site, what travels and what stays.", group: "platform", parent: "/platform" },
  { path: "/what-is-a-vms", label: "What is a VMS?", summary: "Compare a VMS with an NVR or DVR and plan a pilot.", group: "platform", parent: "/" },
  { path: "/compatibility", label: "Compatibility", summary: "Cameras, recorders and network, and how we check them.", group: "platform", parent: "/" },
  { path: "/security", label: "Security", summary: "Data flows, access boundaries and who is responsible for what.", group: "platform", parent: "/" },

  { path: "/features", label: "All features", summary: "Explore video management features and requirements.", group: "features", parent: "/" },
  { path: "/features/multi-site-monitoring", label: "Multi-site monitoring", summary: "Cameras from different branches on the same screen.", group: "features", parent: "/features" },
  { path: "/features/live-video", label: "Live video", summary: "One camera or a wall of them, in the browser.", group: "features", parent: "/features" },
  { path: "/features/intelligent-alerts", label: "Alerts", summary: "What happened, where, and what to do next.", group: "features", parent: "/features" },
  { path: "/features/video-analytics", label: "Video analytics", summary: "Rules for people, vehicles, zones, lines and hours.", group: "features", parent: "/features" },
  { path: "/features/playback-investigations", label: "Playback", summary: "Go back to the moment it happened.", group: "features", parent: "/features" },
  { path: "/features/device-health", label: "Device health", summary: "See which cameras and sites are not answering.", group: "features", parent: "/features" },
  { path: "/features/access-control", label: "Access control", summary: "Decide who can watch which cameras.", group: "features", parent: "/features" },

  { path: "/industries", label: "All industries", summary: "Choose the environment closest to yours.", group: "industries", parent: "/" },
  { path: "/industries/automotive", label: "Automotive", summary: "Showrooms, service bays, handovers and parts yards.", group: "industries", parent: "/industries" },
  { path: "/industries/warehousing-logistics", label: "Warehousing and logistics", summary: "Loading bays, dispatch disputes and perimeters.", group: "industries", parent: "/industries" },
  { path: "/industries/retail", label: "Retail", summary: "Store opening, stockrooms and regional oversight.", group: "industries", parent: "/industries" },
  { path: "/industries/franchises", label: "Franchises", summary: "Oversight across independently run sites.", group: "industries", parent: "/industries" },

  { path: "/about", label: "About", summary: "The problem UNOview exists to solve.", group: "company", parent: "/" },
  { path: "/faq", label: "FAQ", summary: "Straight answers to buying and technical questions.", group: "company", parent: "/" },
  { path: "/contact", label: "Contact", summary: "Tell us about your sites.", group: "company", parent: "/" },

  { path: "/privacy", label: "Privacy", summary: "What this website collects and why.", group: "legal", parent: "/" },
  { path: "/terms", label: "Terms", summary: "Terms for using this website.", group: "legal", parent: "/" },
  { path: "/sitemap", label: "Sitemap", summary: "Every page on this site.", group: "legal", parent: "/" },
];

export function getRoute(path: string): Route {
  const route = routes.find((r) => r.path === path);
  if (!route) throw new Error(`Unknown route: ${path}`);
  return route;
}

export function routesIn(group: RouteGroup): Route[] {
  return routes.filter((r) => r.group === group);
}

/** Home first, the page itself last */
export function trail(path: string): Route[] {
  const route = getRoute(path);
  return route.parent ? [...trail(route.parent), route] : [route];
}
