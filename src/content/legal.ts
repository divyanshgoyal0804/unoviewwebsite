import type { LegalPage } from "./types";

export const privacy: LegalPage = {
  path: "/privacy",
  meta: {
    title: "Privacy notice for this website",
    description:
      "What this website collects when you visit or send an enquiry, why, who handles it, and how to ask us to correct or delete your details.",
  },
  h1: "Privacy notice",
  lede: "This notice describes what this website collects, why, and what happens to it. It is short because the site collects very little.",
  sections: [
    {
      id: "scope",
      title: "What this notice covers",
      body: [
        "This notice covers the UNOview website: the pages you read and the enquiry form. It does not cover the UNOview product, which customers use under separate arrangements.",
      ],
    },
    {
      id: "collected",
      title: "What we collect",
      body: [
        "The only thing you give us is what you type into the enquiry form.",
        "The name, company and email address are required. A phone number, the number of locations, an approximate camera count and a message are optional.",
        "Like most websites, the service that hosts this one keeps routine server logs of requests. These can include your network address, the time, the page requested and your browser type.",
      ],
      list: [
        "Name, company and email address (required).",
        "Phone number, number of locations, approximate camera count and message (optional).",
        "Routine server logs kept by our hosting provider.",
      ],
    },
    {
      id: "use",
      title: "How we use it",
      body: [
        "We use your enquiry to reply to you and to understand what you are asking about. We do not use it for advertising.",
        "Please leave passwords, camera links and sensitive footage out of the form. We do not need them, and the form is not the place for them.",
      ],
    },
    {
      id: "how-it-travels",
      title: "How your enquiry reaches us",
      body: [
        "When you send the form, the website passes your details to an email service, which sends them to our team as an email. Your reply-to address is the one you gave. The website does not keep your enquiry in a database.",
        "The site’s own logs record only that an enquiry was received or refused, with a random reference. They do not contain your name, email address, message or network address.",
      ],
    },
    {
      id: "abuse",
      title: "Protection against abuse",
      body: [
        "To stop the form being flooded, the website keeps short-lived counters in the memory of the server, by network address. The address is scrambled with a key that exists only in memory, so it cannot be turned back into your address, and the counters clear within an hour or when the server restarts.",
        "It also keeps a short-lived record of recent submissions for about ten minutes, so a double click does not send two emails.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and tracking",
      body: [
        "This website sets no cookies. It uses no analytics, advertising or tracking tools, and it loads no scripts or fonts from other companies.",
      ],
    },
    {
      id: "who",
      title: "Who handles your details",
      body: [
        "Your details are handled by the email service that sends your enquiry, by the mailbox that receives it, and by the hosting provider that serves this website. Each handles them only to provide that service.",
        "We do not sell your details.",
      ],
    },
    {
      id: "keeping",
      title: "How long we keep it",
      body: [
        "An enquiry stays in our team’s mailbox for as long as it takes to deal with it, and we do not keep it longer than we need to for that purpose. The site’s counters clear as described above.",
      ],
    },
    {
      id: "your-choices",
      title: "Your choices",
      body: [
        "You can ask us to tell you what we hold about you, to correct it, or to delete it. Send a message through the contact form, say it concerns your earlier enquiry and what you would like done.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this notice",
      body: [
        "If what this website collects changes, we will change this notice to match, and say so on this page.",
      ],
    },
  ],
};

export const terms: LegalPage = {
  path: "/terms",
  meta: {
    title: "Terms of use for this website",
    description:
      "The terms for using the UNOview website: what the content is, what we ask of visitors, who owns the material and what we do not promise.",
  },
  h1: "Terms of use",
  lede: "These terms cover your use of this website. They are not a contract for the UNOview product, which is agreed separately.",
  sections: [
    {
      id: "using",
      title: "Using this website",
      body: [
        "You may read this website and use the enquiry form. By using it you agree to these terms. If you do not agree, please do not use it.",
      ],
    },
    {
      id: "information",
      title: "What the content is",
      body: [
        "The pages describe what UNOview is built to do and the conditions that apply. What works at your sites depends on your cameras, recorders, settings and network, and we confirm that with you before rollout.",
        "The content is general information. It is not an offer, a quotation, or a promise of any result. Examples, places and times shown on the site are illustrations.",
      ],
    },
    {
      id: "acceptable",
      title: "What we ask of visitors",
      body: ["Please use the website and form in good faith. In particular, do not:"],
      list: [
        "Send passwords, camera links, credentials or sensitive footage through the form.",
        "Submit false or unlawful content, or someone else’s details without their agreement.",
        "Try to disrupt the website, probe it for weaknesses, or send automated or bulk submissions.",
        "Copy the site’s text, images or marks for another purpose without permission.",
      ],
    },
    {
      id: "ownership",
      title: "Ownership",
      body: [
        "The UNOview name, logo, text, illustrations and images on this site are protected. Viewing the site does not give you rights to use them.",
      ],
    },
    {
      id: "availability",
      title: "Availability",
      body: [
        "We try to keep the website available and accurate, but we do not promise that it will be uninterrupted or free of errors. We may change or remove content at any time.",
      ],
    },
    {
      id: "liability",
      title: "Liability",
      body: [
        "The website and its content are provided as they are. To the extent the law allows, we are not responsible for loss that arises from relying on the content of this website.",
      ],
    },
    {
      id: "privacy",
      title: "Your details",
      body: ["What happens to details you send is described in the privacy notice."],
    },
    {
      id: "changes",
      title: "Changes",
      body: ["We may update these terms. The version on this page is the one that applies when you use the website."],
    },
  ],
};
