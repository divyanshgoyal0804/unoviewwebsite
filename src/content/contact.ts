import type { LinkRef, PageMeta } from "./types";

export const contact: {
  meta: PageMeta;
  h1: string;
  lede: string;
  whatHappens: { title: string; body: string }[];
  whatToHaveReady: string[];
  privacyNote: string;
  privacyLink: LinkRef;
} = {
  meta: {
    title: "Contact Our VMS Team in Noida, India",
    description:
      "Contact UNOview in Noida, India to discuss CCTV monitoring across your sites, recorder compatibility and the network you need for remote viewing.",
  },
  h1: "Talk to our VMS team.",
  lede: "Tell our team in Noida, India what you want to see across your sites. We only need your name, company and email to get started.",
  whatHappens: [
    {
      title: "Your enquiry reaches our team",
      body: "The form sends your details to our team by email. It is not kept in a database on this website.",
    },
    {
      title: "A person reads it",
      body: "Someone on our team reads what you wrote and replies by email to the address you gave.",
    },
    {
      title: "We ask about your equipment",
      body: "We usually ask about the cameras, recorders and network at your branches. If a deeper conversation makes sense, we suggest one.",
    },
  ],
  whatToHaveReady: [
    "How many branches you run, and roughly how many cameras at each.",
    "The make and model of your recorders and cameras, if you know them.",
    "What you would most like to see or know from head office.",
    "Who would use UNOview, and where they sit.",
  ],
  privacyNote:
    "We use your details only to reply to your enquiry. Please leave out passwords, camera links and sensitive footage.",
  privacyLink: { label: "Read the privacy notice", href: "/privacy" },
};
