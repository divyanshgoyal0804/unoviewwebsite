import { routesIn, type Route } from "@/content/routes";

export interface NavGroup {
  id: string;
  label: string;
  items: { path: string; label: string; summary: string }[];
}

const overviewLabel: Record<string, string> = {
  "/platform": "Platform overview",
};

function toItems(list: Route[]) {
  return list
    .filter((r) => r.path !== "/")
    .map((r) => ({ path: r.path, label: overviewLabel[r.path] ?? r.label, summary: r.summary }));
}

/** Header groups, derived from the route manifest. */
export function navGroups(): NavGroup[] {
  return [
    { id: "platform", label: "Platform", items: toItems(routesIn("platform")) },
    { id: "features", label: "Features", items: toItems(routesIn("features")) },
    { id: "industries", label: "Industries", items: toItems(routesIn("industries")) },
    { id: "company", label: "Company", items: toItems(routesIn("company")).filter((r) => r.path !== "/contact") },
  ];
}
