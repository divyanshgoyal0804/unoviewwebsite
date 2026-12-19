import type { HomeContent } from "@/components/home/types";

export const home: HomeContent = {
  hero: {
    headline: "One video management system for every branch.",
    text: "With UNOview VMS, your security team can monitor live CCTV across locations, respond to alerts and review recordings in one browser. Your footage stays on the recorders at each branch.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Explore features", href: "/features" },
    panoramaLabel:
      "Three example sites shown as one view: a showroom in Pune, a loading dock in Jaipur and a store entrance in Noida",
    views: [
      {
        scene: "showroom",
        alt: "A car showroom floor with cars parked under bright ceiling lights",
        caption: "Showroom, Pune",
      },
      {
        scene: "loading-dock",
        alt: "A truck parked beside the loading bays at a warehouse",
        caption: "Loading dock, Jaipur",
      },
      {
        scene: "store-entrance",
        alt: "View from inside a store towards the glass entrance and checkout",
        caption: "Store entrance, Noida",
      },
    ],
  },

  problem: {
    statement: "Another branch used to mean another phone call.",
    body: [
      "A customer says a carton is missing. The dispatch team remembers loading it. The camera that could settle the question is in Jaipur, and you’re in Pune.",
      "You could call the warehouse, wait for someone to find the right recorder and talk them through the timeline. Or you could open the Jaipur dock camera yourself and go straight to the time on the dispatch note.",
      "A video management system (VMS) brings cameras from separate sites into one workspace. With UNOview, you can review that dispatch from your desk while the warehouse keeps the original recording.",
    ],
    link: { label: "What is a VMS and how does it differ from a recorder?", href: "/what-is-a-vms" },
  },

  shift: {
    title: "Multi-site CCTV monitoring in practice.",
    intro: "See how a security team checks a distant branch, spots an after-hours visitor and reviews an incident.",
    items: [
      {
        id: "remote-viewing",
        title: "The branch is 800 kilometres away. The loading gate is right here.",
        body: "Open any connected camera in a browser, or put four, nine or sixteen on one screen, from different branches side by side. Remote viewing needs your viewers to be able to reach the branch for video, directly or through a relay. We plan that with you before rollout.",
        visual: { kind: "diagram", id: "live-grid", caption: "A wall built from cameras at different branches" },
        link: { label: "Remote CCTV viewing", href: "/features/live-video" },
      },
      {
        id: "midnight-rule",
        title: "A person at the gate at noon is routine. At midnight, it’s a different story.",
        body: "Draw the gate on the camera picture, choose people, and set the hours that matter. The alert arrives with a picture from the moment it happened. Detection runs at the branch, and accuracy depends on camera position, light and distance.",
        visual: { kind: "diagram", id: "zone-rule", caption: "An area and a line drawn over a camera picture" },
        link: { label: "Video analytics for people and vehicles", href: "/features/video-analytics" },
      },
      {
        id: "recording-stays",
        title: "The recording stays at the site. The view reaches headquarters.",
        body: "UNOview does not make its own copy of your footage. When someone reviews an incident, it reads the recording from the recorder that already holds it, and starts a few seconds before the alert.",
        visual: { kind: "diagram", id: "playback-timeline", caption: "Recorded segments and gaps for one camera and one day" },
        link: { label: "CCTV playback and incident review", href: "/features/playback-investigations" },
      },
    ],
  },

  connect: {
    title: "How UNOview connects to your existing CCTV system.",
    body: [
      "A network video recorder (NVR) or digital video recorder (DVR) stores footage at the branch. A small PC on the same network runs UNOview software and connects the branch to the central application.",
      "We check camera and recorder models, firmware and network settings with you before rollout.",
    ],
    visual: {
      kind: "diagram",
      id: "architecture",
      caption: "Cameras and recorders, the branch machine, the network connection and the central application",
    },
    link: { label: "Check camera and recorder compatibility", href: "/compatibility" },
    points: [
      {
        term: "At the branch",
        detail: "The branch PC runs the software. Cameras and recorders may need an account or a change to their settings.",
      },
      {
        term: "On the network",
        detail: "The branch machine opens the connection to the central application. Video travels from that machine to the viewer, directly or through a relay we plan with you. Cameras and recorders are not opened to the internet.",
      },
      {
        term: "In the browser",
        detail: "Viewers see the cameras assigned to them. Administrators and operators can see all connected cameras.",
      },
    ],
  },

  industries: {
    title: "Video surveillance across industries.",
    intro: "Explore a day in the life of a security team at a dealership, warehouse, retail chain or franchise. Each scenario is illustrative.",
    items: [
      {
        name: "Automotive",
        summary: "Showroom openings, vehicle handovers and the parts yard after dark.",
        href: "/industries/automotive",
        scene: "service-bay",
        alt: "A workshop service bay with a car raised on a lift",
      },
      {
        name: "Warehousing and logistics",
        summary: "Dispatch disputes, late trucks and a fence line nobody walks at night.",
        href: "/industries/warehousing-logistics",
        scene: "loading-dock",
        alt: "A truck parked beside the loading bays at a warehouse",
      },
      {
        name: "Retail",
        summary: "Store opening, an entrance complaint and the stockroom after closing.",
        href: "/industries/retail",
        scene: "stockroom",
        alt: "A stockroom with shelves of boxed goods",
      },
      {
        name: "Franchises",
        summary: "Oversight of independently run outlets, limited to what each owner agreed.",
        href: "/industries/franchises",
        scene: "night-gate",
        alt: "A site gate at night under floodlights",
      },
    ],
  },

  closing: {
    title: "Tell us about your sites.",
    body: "Share how many branches you run and what is installed at them. Our team will come back to you with what we would check first.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Read the FAQ", href: "/faq" },
  },
};
