import type { LinkRef, PageMeta } from "./types";

/** Site-wide strings. Page-level copy lives in the other files in this folder. */
export const site = {
  name: "UNOview",
  origin: "https://unoview.in",
  contact: {
    email: "contact@unoview.in",
    phone: "8006369163",
    phoneDisplay: "+91 80063 69163",
    whatsappUrl: "https://wa.me/918006369163",
    linkedInUrl: "https://www.linkedin.com/company/unoviewtech/",
    address: "1st floor A-83, A block, Sector 63, Noida, 201301, India",
  },
  /** One line, used in structured data and as the default description */
  description:
    "UNOview is a browser-based video management system (VMS) for multi-site CCTV monitoring, alerts and playback from local recorders.",
  /** Used for the home page and as the fallback for any page without its own meta */
  defaultMeta: {
    title: "Video Management System (VMS) for Multi-Site CCTV",
    description:
      "Monitor CCTV cameras across multiple sites with UNOview VMS. View live video, get security alerts and review footage from branch recorders in one browser.",
  } satisfies PageMeta,
  cta: {
    primary: { label: "Talk to our team", href: "/contact" } satisfies LinkRef,
    secondary: { label: "Explore features", href: "/features" } satisfies LinkRef,
  },
  /** Shared strings, so the same sentence is never written twice */
  strings: {
    footerLine: "Video management software for businesses with multiple locations.",
    exampleNote:
      "The places, times and situations on this site are examples written to show how UNOview is used. They are not customer stories.",
    modelCheck:
      "UNOview is built to connect to existing cameras and recorders. We check every model with you before rollout.",
    formWarning: "Please leave out passwords, camera links and sensitive footage.",
    skipLink: "Skip to main content",
    notFoundTitle: "Nothing in view at this address.",
  },
} as const;
