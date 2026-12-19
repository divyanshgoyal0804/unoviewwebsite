import type { ContentPage } from "./types";

export const platform: ContentPage = {
  path: "/platform",
  meta: {
    title: "Video Surveillance Software for Security Teams",
    description:
      "See how security and operations teams use UNOview video surveillance software to check sites, respond to alerts and investigate incidents from headquarters.",
  },
  h1: "Video surveillance software for security teams.",
  lede: "Check a store opening, investigate a delivery dispute or respond to a gate alert from one browser. Each branch keeps its recordings on site.",
  heroVisual: { kind: "diagram", id: "live-grid", caption: "Cameras from different branches on one wall" },
  blocks: [
    {
      type: "prose",
      id: "what",
      title: "What can your team manage centrally?",
      body: [
        "UNOview is a video management system (VMS) for businesses with multiple locations. A security operator can watch cameras across the business while a store manager with a viewer account sees only the cameras you assign.",
        "We check which functions your existing equipment can provide before connecting each site.",
      ],
      list: [
        "Live video from any connected branch, in a browser.",
        "Alerts for people and vehicles in areas you draw, in hours you choose.",
        "Playback of recorded footage from the recorders that hold it.",
        "A view of which cameras and branches have stopped answering.",
        "Access that you decide camera by camera.",
      ],
    },
    {
      type: "rows",
      id: "who",
      title: "Who uses it",
      rows: [
        { term: "Owners and directors", detail: "See that a branch is open and operating without waiting for someone to report it." },
        { term: "Heads of security", detail: "Set the rules, decide who may watch which cameras, and review incidents across every site." },
        { term: "Operations leaders", detail: "Check dispatch, opening and closing at many sites from one desk." },
        { term: "IT teams", detail: "Connect and manage branch equipment from headquarters, and know what is installed where." },
        { term: "Regional and branch managers", detail: "Watch their own cameras and receive alerts for them, and nothing else." },
      ],
    },
    {
      type: "spread",
      id: "together",
      title: "How headquarters and branches work together.",
      body: [
        "At each branch, cameras and recorders carry on as they are. A small PC on the same network connects the branch to the central application.",
        "At headquarters, people sign in to that application with their own accounts. Video is requested from the branch when someone watches, and the recording stays where it was made.",
      ],
      visual: { kind: "diagram", id: "architecture", caption: "Cameras and recorders, the branch machine, the network and the central application" },
      link: { label: "How it works", href: "/platform/how-it-works" },
    },
    {
      type: "steps",
      id: "day",
      title: "A typical operating day",
      intro: "An example of how a central team might use UNOview from morning to night.",
      steps: [
        { title: "Opening", body: "The operations lead opens the overview. Every camera is answering except one store, which is listed under Needs attention." },
        { title: "Midday", body: "A regional manager builds a wall of four entrances from different cities and checks that queues are moving." },
        { title: "Afternoon", body: "A dispatch question comes in. The team opens the dock camera, finds the hour on the timeline and watches it." },
        { title: "Evening", body: "Rules limited to after-hours windows come into effect. People who should hear about alerts have their phones set up." },
        { title: "Overnight", body: "An alert reaches the security head with a picture. They acknowledge it, open the recording from just before it and resolve it." },
      ],
    },
    {
      type: "limits",
      id: "limits",
      title: "What can your team manage centrally? not",
      items: [
        "UNOview is video only. It does not control doors, alarms or access cards.",
        "It does not record video. Your recorders do, and UNOview reads from them.",
        "Where the central application is hosted is agreed with you during planning.",
        "We confirm every camera and recorder model with you before rollout. See compatibility for what to have ready.",
      ],
    },
  ],
  related: ["site-per-branch", "cross-site-wall", "push-and-live", "day-timeline", "device-status"],
  next: {
    title: "Tell us how your sites run.",
    body: "Share how many branches you have and how headquarters checks on them today.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "How it works", href: "/platform/how-it-works" },
  },
};

export const howItWorks: ContentPage = {
  path: "/platform/how-it-works",
  meta: {
    title: "How a Multi-Site VMS Connects CCTV Cameras",
    description:
      "Cameras and recorders stay at the branch. A small branch machine links the site to headquarters. See what travels, what stays and what setup needs.",
  },
  h1: "How does a multi-site VMS work?",
  lede: "A branch PC connects local cameras and recorders to the central video management system. Video streams on demand. Device status and alert pictures travel separately.",
  heroVisual: {
    kind: "diagram",
    id: "architecture",
    caption: "Cameras and recorders, the branch machine, the network connection and the central application",
  },
  blocks: [
    {
      type: "rows",
      id: "parts",
      title: "The four parts",
      rows: [
        { term: "Cameras and recorders", detail: "Unchanged. An NVR or DVR is the recorder that stores a branch’s footage. UNOview needs an account on each device and nothing else installed on it." },
        { term: "The branch machine", detail: "A small PC on the same network as the cameras. It runs the UNOview branch software and a local video server. Where analysis rules are used, it also runs the detection." },
        { term: "The connection", detail: "The branch machine opens a connection to the central application and keeps it open. Live video travels between that machine and the viewer’s browser." },
        { term: "The central application", detail: "Where people sign in. It holds users, permissions, rules, alerts and alert pictures, and shows every branch in a browser." },
      ],
    },
    {
      type: "rows",
      id: "travels",
      title: "What travels, and what stays",
      rows: [
        { term: "Stays at the branch", detail: "Recordings, on your recorders. Camera and recorder ports, which are not opened to the internet." },
        { term: "Travels all the time", detail: "Status, keep-alive signals, events and one picture per alert, and log lines that administrators can read." },
        { term: "Travels on request", detail: "Commands to look at a device, search recordings or start playback, and the signalling that sets up a video connection." },
        { term: "Travels while someone watches", detail: "Live video, between the branch machine and the viewer’s browser. It does not pass through the central application." },
      ],
    },
    {
      type: "steps",
      id: "setup",
      title: "What setup involves",
      steps: [
        { title: "Assess", body: "You send equipment and network details. We check your models and settings. See compatibility for the list." },
        { title: "Install the branch machine", body: "Our team installs the branch software with you on a wired PC that stays on." },
        { title: "Create the site and connect", body: "An administrator creates the site. The branch machine is given a token and connects." },
        { title: "Add devices", body: "Devices are found on the branch network or added by address, and named." },
        { title: "Set up people and rules", body: "Accounts, camera permissions, alert rules and phone notifications are created." },
        { title: "Check the viewing path", body: "We confirm that viewers can reach video from where they sit, directly or through a relay." },
      ],
    },
    {
      type: "limits",
      id: "limits",
      title: "Conditions that matter",
      items: [
        "Remote video needs the viewer’s network to reach the branch machine, directly or through a relay server planned with you. The branch opens the connection to headquarters, but video still has to reach the viewer.",
        "The central application must be served over HTTPS.",
        "The branch machine runs on Windows 10 or 11, or on Linux. It should be wired and always on.",
        "A site whose cameras the central server can already reach does not need a branch machine, but it has no analysis rules.",
        "If a branch loses its internet link, its recorders keep recording. Headquarters loses live view, playback and new alerts for that branch until the link returns.",
        "Where the central application is hosted is agreed with you during planning.",
      ],
    },
  ],
  related: ["branch-machine", "onvif-devices", "what-travels", "outage-behaviour", "remote-viewing"],
  next: {
    title: "Check your own setup against this.",
    body: "Tell us what is installed at your branches. We will say what we would confirm first.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "What to have ready", href: "/compatibility" },
  },
};

export const compatibility: ContentPage = {
  path: "/compatibility",
  meta: {
    title: "VMS Compatibility with ONVIF Cameras, NVRs and DVRs",
    description:
      "UNOview is built to connect to ONVIF equipment and some recorder families. Here is what to have ready and how we check your models.",
  },
  h1: "Can your CCTV cameras and recorders connect?",
  lede: "UNOview is built to connect to IP cameras, network video recorders (NVRs) and digital video recorders (DVRs). We check each model, firmware version and configuration before rollout.",
  heroVisual: { kind: "diagram", id: "architecture", caption: "Equipment at the branch, and what connects it" },
  blocks: [
    {
      type: "prose",
      id: "why-no-list",
      title: "Why there is no list of supported models.",
      body: [
        "A list implies a promise about firmware, settings and the network around each device, and no list can keep that promise. The same recorder behaves differently with different settings.",
        "So we say what UNOview is built to connect to, and then we check your actual equipment before rollout. You hear the result for your models, not an average.",
      ],
    },
    {
      type: "rows",
      id: "built-for",
      title: "What can your team manage centrally? built to connect to",
      rows: [
        { term: "ONVIF equipment", detail: "Cameras, NVRs and DVRs that support ONVIF, an open standard for video equipment. An NVR or DVR is a recorder that stores footage." },
        { term: "Some recorder families, directly", detail: "A direct connection for recorder families that do not offer ONVIF, or where it is switched off. Which extras work depends on the family." },
        { term: "Standard streams", detail: "UNOview pulls the camera’s standard video stream over RTSP, a standard way of requesting video from a camera, so the camera needs no change beyond an account." },
        { term: "PTZ cameras", detail: "Cameras that report pan, tilt and zoom can be moved from the browser, with presets, by people you allow." },
        { term: "Recorded footage", detail: "Playback reads from the recorder or camera memory card that holds the footage." },
      ],
    },
    {
      type: "rows",
      id: "needs",
      title: "What a camera or recorder needs",
      rows: [
        { term: "An account for UNOview", detail: "A dedicated user with the rights UNOview needs: live view, and playback, PTZ and events where you want them." },
        { term: "ONVIF switched on", detail: "Where ONVIF is the route, it often has to be enabled in the device settings." },
        { term: "A second stream", detail: "A lighter substream for walls. Without one, the main stream is used." },
        { term: "H.264 where possible", detail: "H.265-only streams may not play in some browsers. An H.264 substream avoids that." },
        { term: "A correct clock", detail: "Footage is searched by device time. UNOview warns when a clock is five minutes or more out." },
      ],
    },
    {
      type: "steps",
      id: "assessment",
      title: "How an assessment works",
      steps: [
        { title: "You send details", body: "Use the list below. Never send passwords." },
        { title: "We review them", body: "We look at models, firmware, recorder settings and the network between branch and viewers." },
        { title: "We confirm each model", body: "Each model and its settings are checked with you before rollout. We tell you what works, what needs a change and what we cannot promise." },
        { title: "We plan the rollout", body: "Branch machines, the viewing path and who needs which access are agreed with you." },
      ],
    },
    {
      type: "prose",
      id: "ready",
      title: "Have these ready",
      body: ["Rough answers are enough to start."],
      list: [
        "How many sites, and how many cameras at each.",
        "Make, model and firmware of each camera and recorder.",
        "Whether each device supports ONVIF, and whether it is switched on.",
        "Video format and resolution of the main and second streams.",
        "How many channels each recorder has.",
        "Whether footage is stored on a recorder or on camera memory cards.",
        "Which cameras are PTZ.",
        "Which detection features the recorders already use.",
        "Each branch’s internet connection, and its upload speed if you know it.",
        "Where viewers sit: office, home, VPN or on the road.",
        "Whether each branch has a PC that could stay on, and its operating system.",
        "Who needs access, and to which branches.",
        "Whether phone alerts matter, and if the application can be served over HTTPS.",
      ],
    },
    {
      type: "limits",
      id: "never",
      title: "What never to send",
      items: [
        "Passwords, for any device or account.",
        "Camera or recorder links and addresses.",
        "Sensitive footage.",
        "We do not need any of these to assess compatibility.",
      ],
    },
  ],
  related: ["onvif-devices", "direct-recorders", "discovery", "channel-mapping", "stream-choice"],
  next: {
    title: "Send us the list.",
    body: "A rough version is enough. We will tell you what we would check first.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Read the FAQ", href: "/faq" },
  },
};

export const security: ContentPage = {
  path: "/security",
  meta: {
    title: "VMS Security, Video Storage and Access Controls",
    description:
      "How video, alerts and credentials move through UNOview, who can see what, and what stays your responsibility. Limits stated plainly.",
  },
  h1: "Where is your video stored and who can see it?",
  lede: "Plain statements about where data lives, how each connection is protected, who can see what, and where our responsibility ends and yours begins.",
  heroVisual: { kind: "diagram", id: "architecture", caption: "Each connection between camera and browser" },
  blocks: [
    {
      type: "rows",
      id: "where",
      title: "Where each thing lives",
      rows: [
        { term: "Recordings", detail: "On your recorders or camera memory cards. UNOview does not make its own copy." },
        { term: "Live video", detail: "Not stored. It is passed on while someone is watching." },
        { term: "Alert pictures and events", detail: "In the central database. Kept for 30 days by default, then deleted. An administrator can change the period." },
        { term: "Users, permissions and the activity log", detail: "In the central database." },
        { term: "Camera and recorder passwords", detail: "Stored encrypted in the central system. The branch machine receives them when it needs to contact a device." },
      ],
    },
    {
      type: "rows",
      id: "connections",
      title: "Each connection, one at a time",
      rows: [
        { term: "Camera to branch machine", detail: "The camera’s standard stream (RTSP, a standard way of requesting video) on the branch’s own network. Protection is whatever the camera offers. UNOview does not control it." },
        { term: "Branch machine to the central application", detail: "The branch machine opens a secure WebSocket connection with a token for that site. No camera or recorder port is opened to the internet." },
        { term: "Browser to the central application", detail: "HTTPS. The central application must be served over HTTPS." },
        { term: "Browser and the branch machine, for video", detail: "WebRTC, encrypted between the browser and the video server. The viewer’s network must be able to reach the branch machine, directly or through a relay." },
        { term: "Phone notifications", detail: "The content is encrypted and delivered through the browser maker’s push service. The picture opens through a link that expires after ten minutes." },
      ],
    },
    {
      type: "rows",
      id: "access",
      title: "Who can see what",
      rows: [
        { term: "Three roles", detail: "Administrators, operators and viewers. Operators see every camera. Viewers see only the cameras they are given, one by one." },
        { term: "Sign-in", detail: "Each person has their own account. Disabling a user, changing a role or resetting a password ends their sessions. Repeated sign-in attempts are limited." },
        { term: "Activity log", detail: "Sign-ins, failed sign-ins and administrative changes are recorded. Watching video is not." },
        { term: "Device addresses", detail: "People who are not administrators never receive device addresses or stream links." },
      ],
    },
    {
      type: "prose",
      id: "third-parties",
      title: "Outside services involved",
      body: [
        "Phone and browser notifications are delivered through the push service of each browser’s maker.",
        "To help browsers find a route for video, the application uses a public address-discovery service (STUN) by default. It can be replaced with your own. A relay server, if one is needed for remote viewing, is set up with you.",
        "The application contains no analytics or tracking tools.",
      ],
    },
    {
      type: "limits",
      id: "limits",
      title: "Limits, stated plainly",
      items: [
        "We do not claim certifications or compliance guarantees. If you have requirements, tell us and we will say what applies.",
        "Encrypting the database and disks belongs to how the central application is hosted. UNOview itself encrypts stored device passwords. Hosting is agreed with you during planning.",
        "If the central application or a branch link is down, recorders keep recording. Headquarters cannot watch that branch, and missed events are not filled in.",
        "Sign-in is by username and password. The FAQ explains what that means for single sign-on.",
        "Streams between a camera and the branch machine are as secure as the camera and the branch network make them.",
      ],
    },
    {
      type: "prose",
      id: "yours",
      title: "What is yours to look after",
      body: [
        "Who receives accounts, and what they may see. Camera accounts and passwords on the devices. The branch network and the PC that runs the branch software. The certificate and address that serve the application over HTTPS. Telling people where cameras point.",
        "We help you plan each of these. We do not take them off your hands.",
      ],
    },
  ],
  related: ["credential-storage", "what-travels", "admin-log", "short-lived-links", "alert-retention"],
  next: {
    title: "Bring your security questions.",
    body: "If your IT or security team has a questionnaire, send it with your enquiry. We will answer what the product supports and say plainly what it does not.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Read the FAQ", href: "/faq" },
  },
};
