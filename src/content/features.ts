import type { ContentPage, PageMeta } from "./types";

export const featuresIndex: { meta: PageMeta; h1: string; lede: string; next: ContentPage["next"] } = {
  meta: {
    title: "VMS Software Features for CCTV Monitoring",
    description:
      "Compare UNOview VMS features for live CCTV monitoring, video analytics, alerts, playback and camera health. Check equipment and network requirements.",
  },
  h1: "Video management software features",
  lede: "Start with the task your team needs to handle. Each feature explains what you can do and where your cameras, recorders or network affect the result.",
  next: {
    title: "Found what you need, or not?",
    body: "Tell us which of these matter most for your branches, and what is missing from your list.",
    primary: { label: "Talk to our team", href: "/contact" },
    secondary: { label: "Read the FAQ", href: "/faq" },
  },
};

export const featurePages: ContentPage[] = [
  {
    path: "/features/multi-site-monitoring",
    meta: {
      title: "Centralised Multi-Site CCTV Monitoring",
      description:
        "Put cameras from different branches on one screen, find any camera by name and see which ones need attention, all from headquarters.",
    },
    h1: "Monitor CCTV across branches on one screen.",
    lede: "Each branch is a site. Any camera a person is allowed to see, at any site, can sit beside any other on the same wall.",
    heroVisual: { kind: "diagram", id: "site-tree", caption: "Sites, recorders and cameras, as organised in UNOview" },
    blocks: [
      {
        type: "spread",
        id: "sites",
        title: "Sites are how headquarters already thinks.",
        body: [
          "Each branch is set up as a site. The recorders and cameras installed there, and the rules and alerts that watch them, belong to it.",
          "The result is a list of places your people already have names for: the Pune showroom, the Jaipur dock, the Noida store.",
        ],
        visual: { kind: "diagram", id: "live-grid", caption: "A wall built from cameras at different sites" },
        link: { label: "How a site connects", href: "/platform/how-it-works" },
      },
      {
        type: "rows",
        id: "finding",
        title: "Finding what you need",
        rows: [
          { term: "The wall", detail: "Choose any camera you may see, from any branch, for any tile. Four, nine or sixteen tiles are available." },
          { term: "Search", detail: "Press Ctrl+K or Cmd+K anywhere in the app and type part of a camera name. The camera picker also has a filter box." },
          { term: "Names", detail: "Administrators rename cameras and hide the ones that should stay off the wall. The name is what everyone searches by." },
          { term: "Overview", detail: "One page shows cameras answering, open alerts, recent alert pictures and the cameras that need attention." },
        ],
      },
      {
        type: "scenario",
        id: "monday-round",
        title: "An example: the Monday round",
        body: [
          "A regional operations manager responsible for six stores opens UNOview at 08:50. The overview says every camera is answering except two at one store, which are listed under Needs attention.",
          "They build a 3 by 3 wall from the entrance camera of each store. Cameras are named “Noida store, entrance” and “Pune store, entrance”, so typing a city finds them all. The wall opens on lighter streams, so it stays quick on a hotel connection.",
          "Nobody was phoned. The manager already knows which store to call about the two cameras.",
        ],
        visual: { kind: "diagram", id: "live-grid", caption: "A wall of entrances from different stores" },
      },
      {
        type: "steps",
        id: "set-up",
        title: "Putting a branch on the map",
        intro: "The order is the same for every branch.",
        steps: [
          { title: "Create the site", body: "An administrator adds the branch as a site and issues its branch machine a connection token." },
          { title: "Connect the devices", body: "Recorders and cameras are found on the branch network or added by address, from headquarters." },
          { title: "Name the cameras", body: "Give each camera a name that starts with the branch, then hide any camera that should not appear on the wall." },
          { title: "Give people access", body: "Operators see everything. Viewers see the cameras an administrator ticks for them." },
        ],
      },
      {
        type: "limits",
        id: "limits",
        title: "What to know before you plan",
        items: [
          "The camera list is sorted by name and is not grouped by branch. Put the branch in every camera name.",
          "UNOview has no “current branch” setting. People move between branches by choosing cameras or searching.",
          "Search matches camera and recorder names. It does not search by branch, tag or by what appears in the picture.",
          "The wall remembers its layout and cameras in that browser on that computer. It does not follow a person to another machine.",
        ],
      },
    ],
    related: ["site-per-branch", "cross-site-wall", "camera-search", "camera-naming", "overview"],
    next: {
      title: "See how your branches would fit.",
      body: "Tell us how many sites you run and what is installed. We will explain how they would be set up and named.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "How access is controlled", href: "/features/access-control" },
    },
  },

  {
    path: "/features/live-video",
    meta: {
      title: "Remote CCTV Viewing in a Web Browser",
      description:
        "Watch live security cameras from remote branches in a browser. Compare 1, 4, 9 and 16-camera layouts, stream quality and network requirements.",
    },
    h1: "Watch live CCTV in your browser.",
    lede: "No viewer program and no plug-in. Open one camera at full quality, or sixteen at once on lighter streams.",
    heroVisual: {
      kind: "scene",
      id: "loading-dock",
      alt: "A truck parked beside the loading bays at a warehouse",
      caption: "A dock camera, as a regional team would see it",
    },
    blocks: [
      {
        type: "spread",
        id: "layouts",
        title: "One camera for detail. A wall for coverage.",
        body: [
          "One control switches between a single camera and a 2 by 2, 3 by 3 or 4 by 4 wall. Double-click any tile to enlarge it while the rest stay in a strip underneath.",
          "Send one camera, or the whole wall, to full screen. The wall remembers its layout and cameras in that browser on that computer.",
        ],
        visual: { kind: "diagram", id: "live-grid", caption: "A 3 by 3 wall with one tile focused" },
      },
      {
        type: "prose",
        id: "streams",
        title: "Full quality to look closely, lighter streams to look widely.",
        body: [
          "Most cameras produce two streams. The main stream is the full-resolution picture. The substream is a smaller picture, meant for walls and thumbnails.",
          "The Automatic setting uses the main stream for a single camera or an enlarged tile, and the substream for everything in a grid. You can also force either one.",
          "Video is passed through as the camera sends it. That is why a camera that sends only H.265, a newer video format, may not play in some browsers. An H.264 substream avoids the problem.",
        ],
      },
      {
        type: "steps",
        id: "session",
        title: "A viewing session",
        steps: [
          { title: "Sign in", body: "Open the central address in any current browser and sign in with your own account." },
          { title: "Choose a layout", body: "Pick 1, 4, 9 or 16 tiles. Phones open a single camera by default." },
          { title: "Pick the cameras", body: "Choose from the cameras you are allowed to see, or press Ctrl+K and type a name." },
          { title: "Look closer", body: "Enlarge a tile, move a PTZ camera (pan, tilt, zoom) to a preset, or open playback for that camera." },
        ],
      },
      {
        type: "scenario",
        id: "airport",
        title: "An example: checking a dock from an airport",
        body: [
          "At 12:10 a regional manager is between flights. A transporter has phoned about a truck waiting at the Jaipur dock. The manager opens UNOview on a phone, picks the dock gate camera and sees the truck.",
          "Halfway through, the airport network drops. The tile shows Reconnecting, then Live again. The manager did not refresh anything and did not have to call the site.",
        ],
        visual: { kind: "scene", id: "loading-dock", alt: "A truck parked beside the loading bays at a warehouse" },
      },
      {
        type: "rows",
        id: "tile-states",
        title: "What a tile tells you",
        intro: "Every tile says what it is doing, in words.",
        rows: [
          { term: "Connecting", detail: "The stream is being opened." },
          { term: "Live", detail: "Video is arriving." },
          { term: "Reconnecting", detail: "The stream dropped. UNOview is retrying by itself." },
          { term: "No signal", detail: "The camera is not answering. The tile gives a reason and a Retry button." },
        ],
      },
      {
        type: "limits",
        id: "remote-limits",
        title: "Remote viewing and the network it needs",
        items: [
          "For a branch with a branch machine, live video travels between that machine and the viewer’s browser. It does not pass through the central application.",
          "So the viewer’s network must be able to reach the branch machine, either directly or through a relay server set up for the purpose. Some office and mobile networks block direct routes.",
          "The central application must be served over HTTPS.",
          "Live video uses WebRTC, the standard browsers use for real-time video. It needs a current browser that supports it. We confirm the browsers your team uses during setup.",
          "We do not publish latency figures.",
        ],
      },
    ],
    related: ["layouts", "focus-fullscreen", "stream-choice", "remote-viewing", "ptz"],
    next: {
      title: "Tell us where your viewers sit.",
      body: "Office, home, a VPN or the road: it decides how remote viewing is set up. Describe your team and your sites.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "See how sites connect", href: "/platform/how-it-works" },
    },
  },

  {
    path: "/features/intelligent-alerts",
    meta: {
      title: "CCTV Alerts and Security Event Notifications",
      description:
        "Rules turn detections and recorder events into alerts with a picture, so the right person can acknowledge, review and resolve.",
    },
    h1: "See what triggered a CCTV alert.",
    lede: "Every alert arrives with a picture from the moment it happened, the camera it came from, and a button that opens the recording.",
    heroVisual: { kind: "diagram", id: "alert-record", caption: "One alert, with its picture and context" },
    blocks: [
      {
        type: "spread",
        id: "anatomy",
        title: "What an alert carries",
        body: [
          "A still picture from the moment it happened, with the detected person or vehicle outlined. The camera, the rule that fired and its severity. When it was first and last seen, and how many times it repeated.",
          "From there, a person can acknowledge it, open the recording from just before it, and resolve it. Who did each, and when, is kept.",
        ],
        visual: { kind: "diagram", id: "alert-record", caption: "An alert with its picture, camera, rule and actions" },
      },
      {
        type: "rows",
        id: "sources",
        title: "Where alerts come from",
        rows: [
          { term: "Analysis at the branch", detail: "People and vehicles in a drawn area, or crossing a drawn line, during the hours you choose." },
          { term: "Your recorder’s own detection", detail: "Motion, tripwire and intrusion events the recorder already raises, on the recorder families where UNOview can read them." },
          { term: "Recorder faults", detail: "Camera tampering, video loss and recorder storage problems, on those same families." },
        ],
      },
      {
        type: "steps",
        id: "journey",
        title: "From event to resolved",
        steps: [
          { title: "Something happens", body: "A person enters a drawn area, a line is crossed or a recorder reports a fault." },
          { title: "A rule matches", body: "The rule’s cameras and hours are checked at the branch and again at headquarters." },
          { title: "The alert is created", body: "It gets its picture. Repeats within the wait period add to its counter." },
          { title: "The right people hear", body: "Only people allowed to watch that camera are notified, subject to their own severity and quiet-hour settings." },
          { title: "Someone takes it", body: "A person acknowledges the alert, opens the recording, then resolves it." },
        ],
      },
      {
        type: "scenario",
        id: "night-gate",
        title: "An example: the gate at 23:40",
        body: [
          "A rule watches the yard gate of a distribution site for people between 22:00 and 06:00. At 23:40 a phone buzzes on the security head’s desk with a picture: one person, standing at the gate.",
          "The security head acknowledges the alert, so the control room knows it is taken, and opens the recording from just before it. A contractor has arrived early for a night job. The alert is resolved.",
          "At noon, the same person at the same gate would have raised nothing.",
        ],
        visual: { kind: "scene", id: "night-gate", alt: "A site gate at night under floodlights" },
      },
      {
        type: "rows",
        id: "noise",
        title: "Keeping the noise down",
        rows: [
          { term: "Repeat wait", detail: "A repeat of the same rule on the same camera inside the wait adds to a counter instead of sending a new alert." },
          { term: "Hours", detail: "A rule can be limited to chosen days and times, including overnight windows." },
          { term: "Severity", detail: "Each person sets the lowest severity they want pushed to their phone." },
          { term: "Quiet hours", detail: "In a person’s quiet hours only critical alerts are delivered. Every alert still appears in the list." },
        ],
      },
      {
        type: "limits",
        id: "limits",
        title: "Conditions that apply",
        items: [
          "Push notifications need HTTPS. On iPhone, add UNOview to the Home Screen first.",
          "People are alerted only about cameras they are allowed to watch live.",
          "Alerts from analysis need the branch machine online. Alerts from a recorder’s own detection need those events switched on in the recorder.",
          "Alerts and their pictures are kept for 30 days by default. Administrators can change that.",
          "Acknowledging marks an alert as taken. It does not assign it to a named person.",
        ],
      },
    ],
    related: ["alert-picture", "push-and-live", "acknowledge-resolve", "repeat-grouping", "event-linked"],
    next: {
      title: "Describe the alerts you wish you had.",
      body: "Tell us what your branches need to know and when. We will say which of it UNOview can raise.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "How the rules work", href: "/features/video-analytics" },
    },
  },

  {
    path: "/features/video-analytics",
    meta: {
      title: "CCTV Video Analytics for People and Vehicles",
      description:
        "Draw zones and lines on the camera picture, choose people or vehicles, and set the hours and dwell time. Analysis runs at the branch.",
    },
    h1: "Set video analytics rules for people and vehicles.",
    lede: "UNOview detects people and vehicles, then applies rules you draw on the picture: an area, a line, a dwell time, a set of hours.",
    heroVisual: { kind: "scene", id: "loading-dock", alt: "A truck parked beside the loading bays at a warehouse", caption: "A dispatch door: the kind of place a rule watches" },
    blocks: [
      {
        type: "spread",
        id: "draw",
        title: "Draw the rule on the picture.",
        body: [
          "Open a still from the camera and mark an area with up to 32 points, or draw a line with an arrow for direction. The rule watches that part of the picture and ignores the rest.",
          "Then choose what counts: people, vehicles, or either.",
        ],
        visual: { kind: "diagram", id: "zone-rule", caption: "An area around a dispatch door and a line across a gate" },
      },
      {
        type: "rows",
        id: "ingredients",
        title: "What a rule can contain",
        rows: [
          { term: "Object type", detail: "People, vehicles (cars, motorcycles, bicycles, buses and trucks), or both." },
          { term: "Area", detail: "Alert when an object is in the area, or when it enters it. An entry alert fires once per object, until it leaves and the area re-arms." },
          { term: "Line", detail: "Alert when an object crosses the line, in either direction or only A to B or B to A. Crossings outside the drawn line do not count." },
          { term: "Dwell time", detail: "Alert only after an object has stayed in the area for a time you set. Loitering never fires before 30 seconds." },
          { term: "Hours", detail: "Chosen days and times, including windows that run past midnight, in a time zone you choose." },
          { term: "Cameras", detail: "One camera, several, or every camera at the site." },
          { term: "Repeat wait", detail: "How long to wait before the same rule on the same camera raises a new alert." },
        ],
      },
      {
        type: "scenario",
        id: "midnight",
        title: "An example: a person at the gate, at noon and at midnight",
        body: [
          "A distribution site has a gate that is busy all day and shut at night. An administrator draws the gate apron as an area, chooses people, and limits the rule to 22:00 until 06:00.",
          "At noon, a dozen people cross the apron and nothing happens. At 01:12 one person stops there. The security head’s phone shows the picture with the person outlined, and the recording is one tap away.",
        ],
        visual: { kind: "scene", id: "night-gate", alt: "A site gate at night under floodlights" },
      },
      {
        type: "prose",
        id: "where",
        title: "Where the analysis happens",
        body: [
          "Analysis runs on the branch machine, beside the cameras. It reads the camera’s lighter substream over the branch’s own network, applies your rules, and sends headquarters only the event and one picture. Video for analysis never uses the branch’s internet link.",
          "Headquarters checks the hours again when the event arrives. If the branch loses its link to headquarters, analysis pauses until it returns. Events in that gap are not filled in afterwards.",
        ],
      },
      {
        type: "limits",
        id: "limits",
        title: "Practical limits",
        items: [
          "Accuracy depends on camera position, light and distance. We have not measured accuracy on customer footage and publish no figure.",
          "Only people and vehicles are detected. UNOview does not detect animals, bags, helmets, number plates or colours.",
          "A rule holds one area or one line. To watch two places, use two rules.",
          "The area is drawn on one reference picture. If the camera is moved, redraw it.",
          "Rules have no exclusion areas and no sensitivity setting.",
          "Analysis needs the branch machine online with the analysis software installed. It does not run at a site the central server reaches directly.",
          "On some recorders you draw over a live picture from the camera. On others you draw over a plain frame.",
        ],
      },
    ],
    related: ["object-types", "zone-rules", "line-crossing", "dwell-time", "schedules"],
    next: {
      title: "Bring one gate and the hours it matters.",
      body: "A single concrete case is the best way to find out whether a rule fits. Tell us about the site and what you need to know.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "How alerts are delivered", href: "/features/intelligent-alerts" },
    },
  },

  {
    path: "/features/playback-investigations",
    meta: {
      title: "CCTV Playback and Video Incident Review",
      description:
        "Find a past incident by camera, day and time, jump from an alert to the recording, and review footage that stays on your recorders.",
    },
    h1: "Review CCTV footage from the time of an incident.",
    lede: "UNOview reads recorded footage from the recorders you already have. Choose a camera and a day, then click the timeline.",
    heroVisual: { kind: "diagram", id: "playback-timeline", caption: "Recorded segments and gaps for one camera and one day" },
    blocks: [
      {
        type: "spread",
        id: "timeline",
        title: "A timeline for every camera and day.",
        body: [
          "Pick a camera and a date. The timeline shows when footage exists, and where it does not. Click anywhere to start watching from that moment.",
          "Zoom from a full day down to ten minutes. Move with the arrow keys. A hatched bar means the recorder reported only the start and end of a recording, so the span is approximate.",
        ],
        visual: { kind: "diagram", id: "playback-timeline", caption: "Recorded spans and a gap on a day timeline" },
      },
      {
        type: "prose",
        id: "source",
        title: "Where the footage comes from.",
        body: [
          "UNOview does not record video. Recordings stay on the recorder (a network video recorder, NVR, or digital video recorder, DVR), or on the camera’s memory card. When someone reviews, UNOview asks the recorder for that moment and plays it in the browser.",
          "So how far back you can look is set on the recorder, and review needs the recorder to be reachable. A camera can be watched live from one device and reviewed from another.",
        ],
      },
      {
        type: "steps",
        id: "review",
        title: "Reviewing an incident",
        steps: [
          { title: "Start where you are", body: "Open the recording from an alert, from a live tile, or pick a camera and a day." },
          { title: "Watch from just before", body: "Playback from an alert starts ten seconds before it, so you see what led up to it." },
          { title: "Move around", body: "Click the timeline, jump 30 seconds either way, or review at a faster speed where the recorder allows it." },
          { title: "Check the next camera", body: "Open the neighbouring camera for the same time. Each camera is reviewed on its own." },
        ],
      },
      {
        type: "scenario",
        id: "dispatch",
        title: "An example: a disputed dispatch",
        body: [
          "At 06:50 a transporter says a truck left the Jaipur yard at 06:10 with a short load. The depot manager is not on site and the site team is busy.",
          "The operations lead opens the dock camera, picks the day, zooms the timeline to the hour and watches the loading. Then the gate camera for the same minutes. They have their own answer, and no one had to look for a clip.",
        ],
        visual: { kind: "scene", id: "loading-dock", alt: "A truck parked beside the loading bays at a warehouse" },
      },
      {
        type: "limits",
        id: "limits",
        title: "What to know",
        items: [
          "One camera and one day at a time.",
          "Faster playback depends on the recorder, and some recorders do not offer it. Starting and jumping can take a moment.",
          "A camera with no recorder or memory card shows that recordings are not available.",
          "Review needs playback permission. A viewer who may watch live but not review sees the alert, not the recording.",
          "If the branch has lost its internet link, review from headquarters is unavailable until it returns.",
        ],
      },
    ],
    related: ["footage-source", "day-timeline", "playback-controls", "event-linked", "alert-picture"],
    next: {
      title: "Find out what your recorders can give us.",
      body: "Review depends on the recorder holding the footage. Tell us what you have and how long it keeps video.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "Check compatibility", href: "/compatibility" },
    },
  },

  {
    path: "/features/device-health",
    meta: {
      title: "CCTV Camera Health and Recorder Monitoring",
      description:
        "See which cameras and branch connections have stopped answering, when each was last seen, and which recorder faults need attention.",
    },
    h1: "Which CCTV cameras are offline?",
    lede: "The overview does. Every camera and branch connection that stops answering is listed under Needs attention, checked about once a minute. UNOview does not send an offline notification, so someone has to look.",
    heroVisual: { kind: "diagram", id: "health-states", caption: "Device and branch states, each with a colour and a word" },
    blocks: [
      {
        type: "spread",
        id: "states",
        title: "Every state has a colour and a word.",
        body: [
          "A device is Online, Offline, Sign-in rejected, Error or Not checked. The dot and the word appear together on the overview, on camera lists and on every live tile, so nothing depends on telling two colours apart.",
          "Administrators also see whether each branch machine is online, and when it was last seen.",
        ],
        visual: { kind: "diagram", id: "health-states", caption: "Online, offline and fault states" },
      },
      {
        type: "rows",
        id: "detected",
        title: "What UNOview can tell you",
        rows: [
          { term: "A device does not answer", detail: "A camera or recorder is unreachable or times out." },
          { term: "Sign-in rejected", detail: "The saved account no longer works. UNOview does not retry it automatically, so the recorder’s account is not locked out." },
          { term: "A stream cannot open", detail: "The tile shows No signal and the reason." },
          { term: "A frozen picture", detail: "The tile notices a picture that has stopped moving and reconnects." },
          { term: "A branch machine is offline", detail: "Cameras at that branch show offline at the next check." },
          { term: "A device clock is out", detail: "A warning appears when a clock is five minutes or more out, because footage is searched by device time." },
          { term: "Faults the recorder reports", detail: "Camera tampering, video loss and storage problems raise alerts, on the recorder families where UNOview can read them." },
        ],
      },
      {
        type: "scenario",
        id: "tuesday",
        title: "An example: Tuesday, 09:05",
        body: [
          "An operations analyst opens the overview. Under Needs attention it lists two cameras at the Noida store. Both show Offline.",
          "The branch machine at Noida was last seen at 03:12. A power cut overnight is the likely reason. The analyst phones the store manager to check that the branch PC has restarted.",
          "Nobody was alerted at 03:12. The overview showed the fault as soon as someone looked.",
        ],
        visual: { kind: "diagram", id: "health-states", caption: "A branch machine that has stopped answering" },
      },
      {
        type: "steps",
        id: "reading",
        title: "Reading a fault",
        steps: [
          { title: "Start on the overview", body: "Needs attention lists every camera that is not online. The page refreshes about every 30 seconds." },
          { title: "Open the device", body: "The device page shows its status message, when it was last seen and how quickly it answered." },
          { title: "Check the branch", body: "The branch connection tells you whether the machine at that site is online, or when it was last seen." },
          { title: "Read the branch logs", body: "Administrators can read the branch machine’s logs in the browser, with passwords removed." },
        ],
      },
      {
        type: "limits",
        id: "limits",
        title: "What the checks cannot see",
        items: [
          "Faults are shown on the overview and on tiles. UNOview does not send an offline notification, and does not announce recovery.",
          "Status belongs to the device. If a recorder goes offline, every channel behind it shows offline.",
          "One dead camera behind a working recorder is found only where the recorder itself reports video loss, which some recorder families do.",
          "Recovery is automatic. Branch connections and streams reconnect, and a device returns to Online when it answers again.",
          "Events that occur while a branch is disconnected are not filled in afterwards.",
        ],
      },
    ],
    related: ["device-status", "branch-connection", "auto-recovery", "recorder-fault-alerts", "clock-check"],
    next: {
      title: "Tell us how you find faults today.",
      body: "The answer shapes what you need from the overview. Describe how a dead camera is discovered in your business now.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "How alerts work", href: "/features/intelligent-alerts" },
    },
  },

  {
    path: "/features/access-control",
    meta: {
      title: "VMS User Roles and Camera Access Permissions",
      description:
        "Three roles, camera-by-camera permissions and a log of sign-ins and changes. These govern who sees video, not who opens doors.",
    },
    h1: "Decide who can watch which cameras.",
    lede: "Three roles and a per-camera list. This controls who can see video. It does not open or lock any door.",
    heroVisual: {
      kind: "scene",
      id: "stockroom",
      alt: "A stockroom with shelves of boxed goods",
      caption: "A camera someone has been given, or not",
    },
    blocks: [
      {
        type: "spread",
        id: "roles",
        title: "Three roles, then a list of cameras.",
        body: [
          "Administrators set up devices, users, rules and sites, and see every camera. Operators watch every camera, live and recorded, and handle alerts. Viewers see only the cameras they are given.",
          "For a viewer, each camera has three separate permissions: watch live, review in playback and move a PTZ camera (pan, tilt, zoom).",
        ],
        visual: { kind: "diagram", id: "access-map", caption: "Roles and the cameras each can reach" },
      },
      {
        type: "rows",
        id: "roles-detail",
        title: "What each role can do",
        rows: [
          { term: "Administrator", detail: "Everything: devices, users, sites, rules, logs and settings, on every camera." },
          { term: "Operator", detail: "Live and playback on every camera, plus alerts. No administration pages. Moving a camera needs a PTZ grant." },
          { term: "Viewer", detail: "Only the cameras explicitly granted, with live, playback and PTZ ticked separately. Alerts and phone notifications follow the same cameras." },
        ],
      },
      {
        type: "scenario",
        id: "regional",
        title: "An example: a regional manager with six stores",
        body: [
          "An administrator creates the manager as a viewer and ticks live and playback on the cameras at their six stores. They do not tick PTZ.",
          "The manager signs in and sees six stores, and no others. Alerts and phone notifications arrive only for those cameras. Settings, devices and rules do not appear.",
          "When a seventh store opens, its cameras stay hidden from the manager until an administrator adds them.",
        ],
        visual: { kind: "scene", id: "store-entrance", alt: "View from inside a store towards the glass entrance and checkout", caption: "One of the six stores on a regional manager's list" },
      },
      {
        type: "rows",
        id: "accountability",
        title: "What is on record",
        rows: [
          { term: "Sign-ins", detail: "Sign-ins and failed sign-ins are logged." },
          { term: "Changes", detail: "New users and permission changes, device and credential changes, new sites, rule changes and saved PTZ presets are logged." },
          { term: "Alerts", detail: "Who acknowledged or resolved an alert, and when." },
          { term: "Sessions", detail: "Disabling a user, changing a role or resetting a password ends their sessions. Signing out also ends the session’s notifications." },
          { term: "Picture links", detail: "The picture in a notification opens through a link that expires after ten minutes and works for that alert only." },
        ],
      },
      {
        type: "limits",
        id: "limits",
        title: "Boundaries",
        items: [
          "These are video permissions. UNOview is video only. It does not connect to door controllers, access cards or alarm panels.",
          "The three roles are fixed. Operators see every camera and cannot be limited, so give people who should be limited the viewer role.",
          "Permissions are set camera by camera. No setting grants a whole branch or region at once.",
          "Watching live or recorded video is not logged. Sign-ins and administrative changes are.",
          "Today an administrator reads the activity log through the system’s interface, not on a page of the web app.",
        ],
      },
    ],
    related: ["three-roles", "per-camera-access", "individual-sessions", "admin-log", "short-lived-links"],
    next: {
      title: "Bring the list of who needs which branches.",
      body: "Who should see what is a short list on paper and a long conversation in practice. Start it with us.",
      primary: { label: "Talk to our team", href: "/contact" },
      secondary: { label: "Franchise networks", href: "/industries/franchises" },
    },
  },
];
