import type { ContentPage } from "./types";

export const about: ContentPage = {
  path: "/about",
  meta: {
    title: "About Our Video Management Software",
    description:
      "Learn why UNOview brings branch cameras into one browser for security and operations teams, and how our team in Noida, India approaches equipment checks.",
  },
  h1: "Why we built UNOview.",
  lede: "Our team in Noida, India builds video management software for businesses with cameras at multiple locations. We focus on the work that happens between a branch and head office.",
  blocks: [
    {
      type: "prose",
      id: "problem",
      title: "The call to the branch",
      body: [
        "A delivery is in dispute. The warehouse has a camera over the dock and a recorder in the back office. The person handling the complaint works in another city.",
        "Finding the footage often means asking a colleague to leave the floor, log in to the recorder and look through a morning of deliveries. If the camera was offline, both people find out too late.",
        "We built UNOview to let the person handling the complaint check the camera and review the recording directly, with the right permissions.",
      ],
    },
    {
      type: "spread",
      id: "approach",
      title: "Local recording, central monitoring",
      body: [
        "A small PC at each branch connects cameras and recorders to one application. An operator at head office can check camera health, open live video or follow an alert back to the recording.",
        "That leaves the original footage on the branch recorder. Its storage capacity and retention settings still determine how far back the team can look.",
      ],
      visual: { kind: "diagram", id: "architecture", caption: "How a connected branch provides video to a remote viewer." },
      link: { label: "Explore the surveillance platform", href: "/platform" },
    },
    {
      type: "rows",
      id: "standards",
      title: "What we check before rollout",
      intro: "Start with a task your team needs to complete at a particular branch.",
      rows: [
        { term: "Equipment", detail: "We check models, firmware and settings with you. A camera that provides live video may still need different settings for playback or events." },
        { term: "Network", detail: "Where will people watch from? A camera wall at head office needs a route for video from each branch and enough upload capacity at the site." },
        { term: "Access", detail: "Decide which cameras each viewer needs and whether they can review recordings. Administrators and operators can see every connected camera." },
      ],
    },
  ],
  related: ["site-per-branch", "cross-site-wall", "footage-source"],
  next: {
    title: "Tell us about your branches.",
    body: "What would you like your team to be able to check from head office?",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Check compatibility", href: "/compatibility" },
  },
};
