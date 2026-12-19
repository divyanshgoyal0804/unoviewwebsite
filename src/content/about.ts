import type { ContentPage } from "./types";

export const about: ContentPage = {
  path: "/about",
  meta: {
    title: "About Our Video Management Software",
    description:
      "Learn why UNOview brings branch cameras into one browser for security and operations teams, and how our team in Noida, India approaches equipment checks.",
  },
  h1: "Why we built UNOview.",
  lede: "Most multi-site businesses already have cameras and recorders at every branch. What gets harder with each new location is knowing where to look, what needs attention and who can act.",
  blocks: [
    {
      type: "prose",
      id: "problem",
      title: "The problem",
      body: [
        "A branch has a recorder in a back room. It has done its job: the footage exists. But the only people who can use it are the people at that branch, and only if they know to look.",
        "Multiply that by thirty branches and the routine becomes the business. A regional manager phones. A shift lead goes to find a clip. A dead camera is noticed when the footage is needed, which is too late.",
        "UNOview exists to change who can see that video, and from where, without asking the branches to replace what they have.",
      ],
    },
    {
      type: "prose",
      id: "approach",
      title: "The approach",
      body: [
        "Leave the cameras and recorders where they are. Connect them with a small machine at each site. Let headquarters open one application in a browser and see the branches it is allowed to see.",
        "Keep video simple. Live view, alerts with a picture, playback from the recorder, and a clear view of what has stopped answering. Decide who sees what, camera by camera.",
      ],
    },
    {
      type: "rows",
      id: "standards",
      title: "How we describe the product",
      intro: "These rules apply to everything on this site.",
      rows: [
        { term: "Conditions beside features", detail: "If a feature depends on your recorder, your network or a setting, we say so next to the feature, once." },
        { term: "Examples are labelled", detail: "The cities, times and situations here are examples. They are not customer stories, and no customer is named." },
        { term: "No numbers we cannot stand behind", detail: "We publish no accuracy, speed, capacity or saving figures. We have not measured them in your environment." },
        { term: "Your equipment is checked, not assumed", detail: "We say what UNOview is built to connect to, and confirm every model with you before rollout." },
      ],
    },
    {
      type: "limits",
      id: "limits",
      title: "What we will not say",
      items: [
        "That it works with every camera.",
        "That it is the only or the first of its kind.",
        "That it is perfectly secure. The security page describes each connection and its limits instead.",
        "Anything about customers, scale or results that we cannot show you.",
      ],
    },
  ],
  related: ["site-per-branch", "cross-site-wall", "footage-source"],
  next: {
    title: "Start with a conversation.",
    body: "Tell us how your branches work today and what you would like to see from head office.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Explore features", href: "/features" },
  },
};
