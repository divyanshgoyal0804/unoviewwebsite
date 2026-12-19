import type { ContentPage } from "./types";

export const vmsGuide: ContentPage = {
  path: "/what-is-a-vms",
  meta: {
    title: "What Is a Video Management System (VMS) for CCTV?",
    description:
      "Learn how a VMS differs from an NVR or DVR, when a recorder alone is enough and how to test video management software with two of your sites.",
  },
  h1: "What is a video management system (VMS)?",
  lede: "A video management system is software that lets you watch security cameras, find recorded footage and control who can see it. In a multi-site CCTV system, one team can do this across locations from a single screen.",
  blocks: [
    {
      type: "rows",
      id: "vms-vs-nvr",
      title: "VMS, NVR or DVR?",
      intro: "Start with two questions. Where is the recording saved? How does the person investigating an incident find it?",
      rows: [
        { term: "Network video recorder (NVR)", detail: "An NVR stores video from network cameras. If a warehouse uses an NVR, its dock recording may be on a disk in the warehouse." },
        { term: "Digital video recorder (DVR)", detail: "A DVR typically converts analogue camera signals into digital recordings. To review them remotely, check which playback functions the recorder makes available over the network." },
        { term: "Video management system (VMS)", detail: "A VMS organises cameras, users and video across devices. Some systems also record video. UNOview reads recordings from compatible equipment at the site, so the recorder still determines how far back you can look." },
      ],
    },
    {
      type: "spread",
      id: "when-to-use",
      title: "When is a recorder enough?",
      body: [
        "If one shop manager checks a handful of cameras and occasionally looks up a sale, the recorder’s own viewer may cover the job.",
        "Now consider a regional manager who checks six shops each morning. Count the separate sign-ins, the time spent finding entrances and the calls needed to confirm whether a blank feed means the camera is down. Those are practical reasons to evaluate a VMS.",
        "Ask the manager to build one view of all six entrances. Then sign in as a shop manager and check that only their assigned cameras appear.",
      ],
      visual: { kind: "diagram", id: "site-tree", caption: "A branch name helps distinguish cameras with similar names at different sites." },
      link: { label: "Explore multi-site monitoring", href: "/features/multi-site-monitoring" },
    },
    {
      type: "scenario",
      id: "incident-review",
      title: "Which dock did the courier use?",
      body: [
        "A courier records a pickup at 14:10. The dispatch note names the depot but leaves the bay blank. Start with the gate recording and look for the van’s arrival. Note the time it turns towards the loading bays.",
        "Open the first bay camera at that time, then check the next one. If the van appears to reach the bay before it passes the gate, compare the clocks on both recorders before drawing a conclusion.",
        "This small exercise tests three things a live camera wall cannot show you. Can you retrieve yesterday’s footage, move between cameras and spot a gap in the recording?",
      ],
      visual: { kind: "scene", id: "loading-dock", alt: "A truck parked beside the loading bays at a warehouse" },
    },
    {
      type: "steps",
      id: "pilot",
      title: "How to test VMS software at two sites",
      intro: "Choose one typical branch and one with an older recorder or a slower connection. Run the same checks at each and write down where the results differ.",
      steps: [
        { title: "List the equipment", body: "Record the model, firmware, camera count and recording location. Check live view and playback separately for each recorder model. A working live stream tells you little about access to older footage." },
        { title: "Use the real viewing location", body: "From the office where staff will work, open the expected number of cameras during a busy hour. Compare the lighter stream with full quality. Can the operator still see the detail the job needs?" },
        { title: "Rebuild an incident", body: "Pick an event with a known time, such as a delivery. Ask someone who was away that day to find it. Note how long it takes and whether they need help from the branch." },
        { title: "Check who can see what", body: "Use a viewer account for one branch. Test the camera list, live video, playback and alert visibility. Repeat with an account responsible for both sites." },
        { title: "Review a missed event", body: "Compare a known arrival with the alerts for the same hour. Check lighting, camera angle, detection zone and schedule. Record both missed events and unnecessary notifications." },
        { title: "Agree on the gaps", body: "Ask who will check camera health, where an investigator can export a clip and what happens when a branch loses internet access. In UNOview, staff check offline status on the overview and use the recorder’s own tools for export where available." },
      ],
    },
    {
      type: "spread",
      id: "network",
      title: "What travels between sites?",
      body: [
        "Recording location and remote viewing are separate decisions. With UNOview a small PC at each branch connects to the central application. Status updates and alert pictures can reach the central team even when nobody is watching live video.",
        "For live view and playback, the viewer needs a video path to the branch PC, directly or through a relay. Include that path in the pilot. A test from the branch Wi-Fi alone will miss problems that only affect head office.",
      ],
      visual: { kind: "diagram", id: "architecture", caption: "The route from a branch recorder to a remote viewer in UNOview." },
      link: { label: "See how the branch connection works", href: "/platform/how-it-works" },
    },
  ],
  related: ["stream-choice", "footage-source", "clock-check", "per-camera-access", "outage-behaviour"],
  next: {
    title: "Which recorders do you have?",
    body: "Share the models and the tasks you want to test. Leave out passwords, camera links and footage.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Check compatibility", href: "/compatibility#ready" },
  },
};
