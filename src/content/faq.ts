import type { ContentPage, FaqGroup, PageMeta } from "./types";

const groups: FaqGroup[] = [
  {
    id: "equipment",
    title: "Your equipment and your branches",
    items: [
      {
        id: "vms-meaning",
        q: "What does VMS mean in CCTV?",
        a: [
          "VMS stands for video management system. It is software that lets a security team view cameras, review recordings and manage access. In UNOview, the branch recorder stores the footage and the central team can review it in a browser.",
        ],
        links: [{ label: "Compare a VMS, NVR and DVR", href: "/what-is-a-vms#vms-vs-nvr" }],
      },
      {
        id: "keep-recorders",
        q: "Can we keep our current recorders?",
        a: [
          "If your models and settings are compatible, the existing recorder stays in place. UNOview reads footage from it without making another recording.",
          "Each device needs an account for UNOview, and ONVIF, an open standard for video equipment, often needs to be switched on. We confirm each model with you before rollout.",
        ],
        links: [{ label: "Compatibility", href: "/compatibility" }],
      },
      {
        id: "my-model",
        q: "Has it been used with my recorder model?",
        a: [
          "We do not publish a list of supported models, and we do not claim a model works until we have checked it with you. A list cannot account for firmware, settings or your network.",
          "Send us the make, model and firmware of your recorders. We will tell you what we find.",
        ],
        links: [{ label: "What to have ready", href: "/compatibility" }],
      },
      {
        id: "install",
        q: "What needs to be installed at a branch?",
        a: [
          "One small PC on the same network as the cameras, running the UNOview branch software. Nothing is installed on the cameras or recorders.",
          "The PC should be wired and stay on. It runs on Windows 10 or 11, or on Linux. Our team installs it with you.",
        ],
        links: [{ label: "How it works", href: "/platform/how-it-works" }],
      },
      {
        id: "assess",
        q: "What do you need to know to assess our setup?",
        a: [
          "How many sites and cameras, the make, model and firmware of each device, whether ONVIF is on, how footage is stored, each branch’s internet connection, where your viewers sit and who needs access to what.",
          "Never send passwords, camera links or footage. We do not need them.",
        ],
        links: [{ label: "The full list", href: "/compatibility" }],
      },
      {
        id: "how-many",
        q: "How many cameras and sites can it handle?",
        a: [
          "We publish no maximum, because we have not measured one that we would stand behind. A wall shows up to 16 cameras at once.",
          "Tell us how many sites and cameras you have. We size the branch machine and the network with you.",
        ],
      },
      {
        id: "franchise-owners",
        q: "Can independently owned outlets be kept separate?",
        a: [
          "Access is set camera by camera, so an owner or a regional manager can be limited to the cameras agreed. Accounts are created by administrators, and administrators see every camera.",
          "If outlets must be fully apart from each other, tell us. It changes how we plan.",
        ],
        links: [{ label: "Franchises", href: "/industries/franchises" }],
      },
    ],
  },
  {
    id: "video",
    title: "Video, recordings and the network",
    items: [
      {
        id: "footage-location",
        q: "Where is footage stored?",
        a: [
          "On your recorders, or on camera memory cards. UNOview does not make its own copy.",
          "It stores alert pictures, kept for 30 days by default, plus user, device and status data. Your administrator can change the period for alert pictures.",
        ],
        links: [{ label: "Playback", href: "/features/playback-investigations" }],
      },
      {
        id: "internet-down",
        q: "What if the internet goes down?",
        a: [
          "Your recorders keep recording. Headquarters loses live view, playback and new alerts from that branch until the link returns. The branch machine reconnects by itself.",
          "Events that happen during the outage are not filled in afterwards.",
        ],
        links: [{ label: "Security", href: "/security" }],
      },
      {
        id: "remote",
        q: "Does live video work from outside the office?",
        a: [
          "Yes, with a condition. Video travels between the branch machine and the viewer’s browser. The viewer’s network must be able to reach that machine, directly or through a relay server we plan with you.",
          "The central application must be served over HTTPS.",
        ],
        links: [{ label: "Live video", href: "/features/live-video" }],
      },
      {
        id: "browsers",
        q: "Which browsers does it work in?",
        a: [
          "Current desktop and mobile browsers that support WebRTC, the standard browsers use for live video. We confirm the browsers your team uses during setup.",
          "There is no separate mobile app. UNOview works in a phone browser and can be added to the home screen.",
        ],
      },
      {
        id: "export",
        q: "Can I export a clip as evidence?",
        a: [
          "No. UNOview plays recordings in the browser but does not export clips.",
        ],
      },
    ],
  },
  {
    id: "alerts",
    title: "Alerts and detection",
    items: [
      {
        id: "detect",
        q: "What can it detect?",
        a: [
          "People and vehicles, in an area or across a line you draw, in hours you choose. It can also turn a recorder’s own events into alerts, such as motion, tripwire and video loss, on some recorder families.",
          "It does not detect animals, bags, number plates or colours.",
        ],
        links: [{ label: "Video analytics", href: "/features/video-analytics" }],
      },
      {
        id: "accuracy",
        q: "How accurate is the detection?",
        a: [
          "We publish no accuracy figure, because we have not measured one on your footage. Results depend on camera position, light and distance.",
          "The way to find out is to try a rule on one of your cameras during setup.",
        ],
      },
      {
        id: "offline-notice",
        q: "Will I be told when a camera goes offline?",
        a: [
          "Not by a message. The overview lists every camera and branch that has stopped answering under Needs attention, checked about once a minute. UNOview does not send an offline notification.",
        ],
        links: [{ label: "Device health", href: "/features/device-health" }],
      },
      {
        id: "channels",
        q: "Can alerts go by SMS, email or WhatsApp, or escalate?",
        a: [
          "No. Alerts appear in the app and arrive as push notifications on phones and desktop browsers that you allow. UNOview does not send SMS, email or WhatsApp messages, and does not escalate an unanswered alert.",
        ],
        links: [{ label: "Alerts", href: "/features/intelligent-alerts" }],
      },
    ],
  },
  {
    id: "access-security",
    title: "Access and security",
    items: [
      {
        id: "regional-manager",
        q: "Can a regional manager see only their sites?",
        a: [
          "They can see only the cameras they have been given. Live view, playback, alerts and phone notifications all follow that list.",
          "Access is set camera by camera. There is no setting for a whole branch or region, so an administrator ticks the cameras for each person.",
        ],
        links: [{ label: "Access control", href: "/features/access-control" }],
      },
      {
        id: "sso",
        q: "Does it support single sign-on or two-step verification?",
        a: [
          "No. Each person signs in with their own username and password.",
        ],
        links: [{ label: "Security", href: "/security" }],
      },
      {
        id: "secure",
        q: "Is it secure, certified or compliant?",
        a: [
          "We describe each connection and its limits on the security page. We do not claim certifications or compliance guarantees.",
          "If you have requirements, send them with your enquiry. We will say what applies.",
        ],
        links: [{ label: "Security", href: "/security" }],
      },
      {
        id: "logging",
        q: "Is there a record of who watched which camera?",
        a: [
          "No. Sign-ins and administrative changes are logged, and so are alert acknowledgements. Watching live or recorded video is not.",
        ],
      },
      {
        id: "doors",
        q: "Does it work with door access or alarm panels?",
        a: [
          "No. UNOview is video only. Its permissions decide who can watch cameras, not who can open doors.",
        ],
      },
    ],
  },
  {
    id: "working-with-us",
    title: "Working with us",
    items: [
      {
        id: "choosing-vms",
        q: "How do I choose security surveillance software for multiple branches?",
        a: [
          "Take a typical incident, such as a missing delivery, and ask a manager at head office to find the recording without calling the branch. Then check whether a local viewer can see only the cameras assigned to them.",
          "Repeat both tasks at a site with older equipment or a slower connection. Check live viewing, recorder playback and alerts separately before deciding which sites to connect.",
        ],
        links: [
          { label: "Two-site VMS test plan", href: "/what-is-a-vms#pilot" },
          { label: "Compare VMS features", href: "/features" },
        ],
      },
      {
        id: "hosting",
        q: "Where is the central application hosted?",
        a: [
          "That is agreed with you during planning.",
        ],
      },
      {
        id: "price",
        q: "How much does it cost?",
        a: [
          "There is no price list on this site. Tell us how many sites and cameras you have and what you want from them, and our team will come back to you.",
        ],
        links: [{ label: "Contact", href: "/contact" }],
      },
      {
        id: "trial",
        q: "Can we try it before we decide?",
        a: [
          "There is no self-service trial or demo login on this site, and no live product to click through. Everything it does is described on the features pages.",
          "Tell us what you would want to see, and our team will say how we would go about it.",
        ],
        links: [{ label: "Explore features", href: "/features" }],
      },
      {
        id: "customers",
        q: "Can you name customers?",
        a: [
          "Not on this site. The examples here are written to show how UNOview is used. They are not customer stories.",
        ],
      },
    ],
  },
];

export const faq: { meta: PageMeta; h1: string; lede: string; groups: FaqGroup[]; next: ContentPage["next"] } = {
  meta: {
    title: "VMS FAQs on Cameras, Recorders and Remote Access",
    description:
      "Answers for teams evaluating UNOview VMS. Learn where CCTV footage stays, which recorders need checks and what happens if a branch goes offline.",
  },
  h1: "Video management system FAQs",
  lede: "Start with your existing cameras and recorders, then check what remote viewing, video analytics and alerts will need at each branch.",
  groups,
  next: {
    title: "Your question is not here?",
    body: "Ask it. If we do not know the answer for your setup, we will say that, and find out.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Explore features", href: "/features" },
  },
};
