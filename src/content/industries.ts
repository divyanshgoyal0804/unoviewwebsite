import type { ContentPage, IndustryPage, PageMeta } from "./types";

export const industriesIndex: {
  meta: PageMeta;
  h1: string;
  lede: string;
  howToChoose: { title: string; intro: string; rows: { term: string; detail: string }[] };
  next: ContentPage["next"];
} = {
  meta: {
    title: "Video Surveillance by Industry",
    description:
      "Dealerships, warehouses, retail chains and franchise networks each ask different questions of their cameras. Find the day closest to yours.",
  },
  h1: "How different industries use CCTV.",
  lede: "A showroom, a dock and a stockroom all have cameras. What each one needs to know, and when, is different. Each page follows one invented day.",
  howToChoose: {
    title: "How to choose the page closest to you",
    intro: "Start with the question you are asked most often, not the sign over the door.",
    rows: [
      { term: "Customers and vehicles come and go", detail: "Automotive. Handovers, service bays and a parts yard that is empty at night." },
      { term: "Trucks and goods are the risk", detail: "Warehousing and logistics. Dispatch disputes, dock doors and a perimeter." },
      { term: "Many similar stores under one head office", detail: "Retail. Opening checks, entrance complaints and stockrooms." },
      { term: "Outlets belong to different owners", detail: "Franchises. Oversight that stays inside what each owner has agreed." },
    ],
  },
  next: {
    title: "Not quite one of these?",
    body: "Describe your sites and what you need to know about them. Many businesses sit between two of these pages.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Explore features", href: "/features" },
  },
};

export const industryPages: IndustryPage[] = [
  {
    path: "/industries/automotive",
    name: "Automotive",
    meta: {
      title: "Car Dealership CCTV Monitoring and Surveillance",
      description:
        "Check showroom openings from headquarters, review vehicle handovers in the service bay and get an alert when a person enters the parts yard at night.",
    },
    h1: "CCTV monitoring for car dealerships.",
    lede: "Showrooms open at nine. Cars are handed over at noon. The parts yard is quiet after dark. UNOview lets head office see all three without a phone call.",
    hero: { kind: "scene", id: "service-bay", alt: "A workshop service bay with a car raised on a lift", caption: "A service bay" },
    summary: "Showroom openings, vehicle handovers and the parts yard after dark.",
    questions: [
      "Is the showroom open when it should be, and are the cars where they should be?",
      "What happened at the vehicle handover, and when?",
      "Who is in the parts yard after hours?",
      "Which dealership needs attention first this morning?",
      "Who at each dealership may see which cameras?",
      "Can the recorders we already have stay?",
    ],
    day: [
      {
        time: "08:40",
        title: "Is the showroom open?",
        situation:
          "The sales manager at the Pune showroom is stuck in traffic. The first customers are due at nine, and the regional head wants to know whether the doors are open and the lights are on.",
        response:
          "The regional head opens the overview and sees every Pune camera answering. They put the front door and the showroom floor on one wall with two other dealerships and check all three in a glance. No one had to call.",
        capabilities: ["overview", "cross-site-wall", "remote-viewing"],
        visual: { kind: "scene", id: "showroom", alt: "A car showroom floor with cars parked under bright ceiling lights" },
      },
      {
        time: "13:15",
        title: "What happened at the handover?",
        situation:
          "A customer says their car left the service bay with a mark on the rear bumper. The service manager says it was clean when it left at about 12:40.",
        response:
          "The service head opens the bay camera for that day, zooms the timeline to the hour and watches the handover. The footage comes from the recorder at the dealership, so nothing had to be sent first.",
        capabilities: ["day-timeline", "playback-controls", "footage-source"],
        visual: { kind: "scene", id: "service-bay", alt: "A workshop service bay with a car raised on a lift" },
      },
      {
        time: "22:30",
        title: "Someone in the parts yard.",
        situation:
          "The parts yard behind the workshop is lit but unstaffed from eight in the evening. A delivery truck at seven in the morning is routine. A person standing by the fence at half past ten is not.",
        response:
          "A rule watches the yard for people between 20:00 and 07:00 and waits 30 seconds before alerting, so a guard walking past does not trigger it. The security head’s phone shows a picture. They acknowledge it and open the recording from just before.",
        capabilities: ["zone-rules", "schedules", "dwell-time", "push-and-live", "acknowledge-resolve"],
        visual: { kind: "scene", id: "night-gate", alt: "A site gate at night under floodlights" },
      },
    ],
    consider: [
      {
        title: "Point cameras at the moments that matter",
        body: "A handover is only reviewable if a camera sees it. Walk the bay, the delivery bay and the yard gate before you decide where cameras are needed.",
      },
      {
        title: "Give each dealer principal their own cameras",
        body: "Permissions are set camera by camera. A principal can be limited to their dealership, and a group security head can see all of them.",
      },
      {
        title: "Tell people where cameras are",
        body: "Showrooms and service bays have staff and customers in them. Decide what is covered, and say so with signs and in staff briefings.",
      },
    ],
    next: {
      title: "Describe your dealerships.",
      body: "Tell us how many dealerships you run and what each has installed. We will say what we would check first.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "Check compatibility", href: "/compatibility" },
    },
  },

  {
    path: "/industries/warehousing-logistics",
    name: "Warehousing and logistics",
    meta: {
      title: "Warehouse and Logistics Video Surveillance",
      description:
        "Settle dispatch disputes from recorded footage, watch dock gates at several depots on one wall and get alerts on a perimeter at night.",
    },
    h1: "Warehouse surveillance from gate to loading dock.",
    lede: "Check an arriving truck on live CCTV, review a disputed dispatch and set a rule for people near the fence after hours.",
    hero: { kind: "scene", id: "loading-dock", alt: "A truck parked beside the loading bays at a warehouse", caption: "A loading dock" },
    summary: "Dispatch disputes, late trucks and a fence line nobody walks at night.",
    questions: [
      "Did the truck leave when the transporter says it did?",
      "Is the inbound truck at the gate yet?",
      "What happened at dock door four between six and seven?",
      "Who is on the perimeter after the shift ends?",
      "How do depots many hours apart share one view?",
      "Can the recorders we already have stay?",
    ],
    day: [
      {
        time: "06:50",
        title: "A disputed dispatch.",
        situation:
          "A transporter says a truck left the Jaipur yard at 06:10 with a short load. The depot manager is not on site and the shift lead is busy.",
        response:
          "The operations lead opens the dock camera for the day, zooms the timeline to the hour and watches the loading. Then the gate camera for the same minutes. The answer comes from the recorder’s footage, not from someone’s memory.",
        capabilities: ["day-timeline", "playback-controls", "footage-source"],
        visual: { kind: "scene", id: "loading-dock", alt: "A truck parked beside the loading bays at a warehouse" },
      },
      {
        time: "13:15",
        title: "Is the truck at the gate?",
        situation:
          "An inbound consignment is due at one. Three depots expect trucks this afternoon, and the planning team wants to know which gates have a truck waiting.",
        response:
          "The planner puts the gate cameras of the three depots on one 2 by 2 wall. Wall views use lighter streams, so it stays responsive on the office network. One gate is clear. Another has a truck waiting.",
        capabilities: ["cross-site-wall", "layouts", "stream-choice"],
      },
      {
        time: "22:30",
        title: "A person on the fence line.",
        situation:
          "The fence behind the warehouse is not walked after the shift ends at nine. Anyone near it between nine at night and five in the morning is a question.",
        response:
          "A rule watches the strip beside the fence for people during those hours. At 22:30 an alert arrives with a picture. The duty manager opens the recording from just before it and sees who it was.",
        capabilities: ["zone-rules", "schedules", "push-and-live", "event-linked"],
        visual: { kind: "scene", id: "night-gate", alt: "A site gate at night under floodlights" },
      },
    ],
    consider: [
      {
        title: "Place cameras where disputes start",
        body: "Dock doors and the yard gate settle most arguments. Make sure each is covered, and that recorders keep footage long enough for a dispute to surface.",
      },
      {
        title: "A branch machine at each depot",
        body: "One wired PC per depot connects the site. Perimeter rules need it, because analysis runs there.",
      },
      {
        title: "Plan the network for remote viewing",
        body: "Video travels from the depot to the viewer. Tell us where your planners and managers sit so we can plan a path that works.",
      },
    ],
    next: {
      title: "Describe your depots.",
      body: "Tell us how many you run, how big they are and what is installed. We will say what we would check first.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "See how it works", href: "/platform/how-it-works" },
    },
  },

  {
    path: "/industries/retail",
    name: "Retail",
    meta: {
      title: "Retail CCTV Monitoring for Multiple Stores",
      description:
        "Check store openings from head office, review an entrance complaint from the recording and get an alert for the stockroom after closing.",
    },
    h1: "Monitor CCTV across your retail stores.",
    lede: "From head office, check which stores have opened, review a complaint at the entrance and see who entered a stockroom after closing.",
    hero: { kind: "scene", id: "store-entrance", alt: "View from inside a store towards the glass entrance and checkout", caption: "A store entrance" },
    summary: "Store opening, an entrance complaint and the stockroom after closing.",
    questions: [
      "Which stores are open as scheduled?",
      "What happened at the entrance when the customer says it did?",
      "Who goes into the stockroom, and when?",
      "How does a regional manager see only their stores?",
      "Which store has a camera that has stopped working?",
      "Can the recorders we already have stay?",
    ],
    day: [
      {
        time: "08:40",
        title: "Which stores are open?",
        situation:
          "The regional manager is responsible for six stores that should open at nine. Two store managers have not messaged yet.",
        response:
          "The manager opens the overview and sees every camera answering, then builds a 3 by 3 wall from the entrance cameras. Cameras are named by city and store, so typing a name finds them all. Two shutters are still down. A call goes to those two stores only.",
        capabilities: ["overview", "camera-search", "cross-site-wall", "layouts"],
        visual: { kind: "scene", id: "store-entrance", alt: "View from inside a store towards the glass entrance and checkout" },
      },
      {
        time: "13:15",
        title: "A complaint at the entrance.",
        situation:
          "A customer writes in to say a guard stopped them at the door at about 11:30 yesterday. Head office wants to see what happened before replying.",
        response:
          "The regional manager opens the entrance camera, picks yesterday, zooms the timeline to the hour and watches it. Nobody had to ask the store to find the footage first. The reply is based on what the camera saw.",
        capabilities: ["day-timeline", "playback-controls", "footage-source"],
      },
      {
        time: "22:30",
        title: "The stockroom after closing.",
        situation:
          "The store closed at ten. The stockroom behind the till should be empty until the receiving team arrives at seven.",
        response:
          "A rule watches the stockroom doorway for people between 22:00 and 07:00. At 22:30 an alert reaches the store manager and the regional manager, because both have been given that camera. Each gets a picture, and each has their own quiet hours.",
        capabilities: ["zone-rules", "schedules", "push-and-live", "per-camera-access"],
        visual: { kind: "scene", id: "stockroom", alt: "A stockroom with shelves of boxed goods" },
      },
    ],
    consider: [
      {
        title: "A consistent naming habit",
        body: "Name every camera with the city and the store first. Search and the camera picker work from names, so a habit set on day one saves time forever.",
      },
      {
        title: "Store managers see their store",
        body: "Give each store manager the viewer role and tick their cameras. They will not see other stores, the settings or the rules.",
      },
      {
        title: "Start with a few stores",
        body: "Connect a small group, set the rules, learn what the alerts feel like, then roll out. We plan this with you.",
      },
    ],
    next: {
      title: "Describe your stores.",
      body: "Tell us how many you run and what is installed in them. We will say what we would check first.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "Explore features", href: "/features" },
    },
  },

  {
    path: "/industries/franchises",
    name: "Franchises",
    meta: {
      title: "Franchise CCTV Monitoring and Camera Permissions",
      description:
        "Plan viewer permissions for independently owned outlets. See how a franchise can assign camera access to regional managers and handle shared alerts.",
    },
    h1: "Manage CCTV access across franchise outlets.",
    lede: "Give regional managers viewer accounts and choose which cameras they can watch at each outlet. Administrators and operators have access to all connected cameras.",
    hero: { kind: "scene", id: "night-gate", alt: "A site gate at night under floodlights", caption: "An outlet gate after hours" },
    summary: "Oversight of independently run outlets, limited to what each owner agreed.",
    questions: [
      "Which cameras at an independently owned outlet may head office see?",
      "How does a regional manager see only the outlets they look after?",
      "Can an owner see their own cameras, and no one else’s?",
      "Who can see what, and who decided?",
      "What is on record about who watched?",
      "Can the recorders each owner already has stay?",
    ],
    day: [
      {
        time: "09:10",
        title: "A new outlet joins the network.",
        situation:
          "A franchisee in Indore has signed up. The agreement lets a regional manager watch the entrance and cash counter. The stockroom is outside that manager’s remit.",
        response:
          "An administrator names the cameras and creates the regional manager as a viewer. They tick live and playback on the entrance and the counter, and leave the stockroom unticked. The stockroom camera stays out of the manager’s camera list.",
        capabilities: ["camera-naming", "three-roles", "per-camera-access"],
        visual: { kind: "diagram", id: "access-map", caption: "A viewer whose list covers only the cameras agreed" },
      },
      {
        time: "13:15",
        title: "A regional round, inside the agreement.",
        situation:
          "The regional manager looks after eight outlets and wants to check that entrances are staffed and tidy at lunch.",
        response:
          "The manager opens one 3 by 3 wall. It contains only the cameras they have been given, from eight outlets. Cameras they were not given do not appear in the picker.",
        capabilities: ["cross-site-wall", "layouts", "per-camera-access"],
      },
      {
        time: "22:30",
        title: "An alert reaches the right people.",
        situation:
          "After closing, a person enters the outlet’s back yard. The owner and the regional manager have both been granted that camera.",
        response:
          "A rule limited to night hours raises the alert with a picture. Both get it on their phones, each according to their own settings. A third person who was not given that camera hears nothing.",
        capabilities: ["zone-rules", "schedules", "push-and-live", "personal-notifications", "per-camera-access"],
        visual: { kind: "scene", id: "night-gate", alt: "A site gate at night under floodlights" },
      },
    ],
    consider: [
      {
        title: "Consent is a decision, and it is yours to make",
        body: "UNOview enforces what you agree, camera by camera. It cannot decide what an owner should agree to. Settle what head office may see in the franchise agreement first, then set permissions to match.",
      },
      {
        title: "Independent owners and administrators",
        body: "Accounts are created by administrators, and administrators see every camera. An owner can be given the viewer role for their own outlet, but cannot administer only their own outlet. If outlets must be kept fully apart from each other, tell us. It changes how we plan.",
      },
      {
        title: "Be honest about what is recorded",
        body: "Sign-ins and permission changes are logged. Who watched which camera is not. If owners will ask who has been looking, you need to know that before you promise it.",
      },
    ],
    next: {
      title: "Describe your network and its agreements.",
      body: "Tell us how many outlets you have and how they are owned. We will say how permissions would be shaped.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "How access is controlled", href: "/features/access-control" },
    },
  },
];
